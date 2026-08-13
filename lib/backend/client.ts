// ─────────────────────────────────────────────────────────────────────────────
// PLATFORM BACKEND CLIENT — pre-baked, treat as read-only plumbing.
//
// The device holds NO Stripe key and NO AWS credentials. Payments and file
// uploads go through the Excelsior backend (EXPO_PUBLIC_API_URL) authenticated
// with the app token. This module is defensive by contract:
//  - the base URL is SANITIZED (a trailing space/slash in the env crashes iOS
//    native networking with a malformed URL — a hard crash, not a catchable one);
//  - every helper throws a clear Error instead of passing undefined onward, so
//    a failed backend response shows a message instead of crashing the app.
// ─────────────────────────────────────────────────────────────────────────────
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

const APP_ID = process.env.EXPO_PUBLIC_APP_ID ?? '';

function apiUrl(): string {
  const raw = process.env.EXPO_PUBLIC_API_URL ?? '';
  const clean = raw.trim().replace(/\/+$/, '');
  if (!clean) throw new Error("EXPO_PUBLIC_API_URL n'est pas configurée.");
  return clean;
}

async function backendPost<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${apiUrl()}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-mobile-token': process.env.EXPO_PUBLIC_MOBILE_API_TOKEN ?? '',
    },
    body: JSON.stringify({ appId: APP_ID, ...body }),
  });
  const data = (await res.json().catch(() => null)) as T | null;
  if (!res.ok || data === null) {
    const msg = (data as { error?: string } | null)?.error;
    throw new Error(msg || `Le serveur a répondu ${res.status}.`);
  }
  return data;
}

// ── Payments — hosted Stripe Checkout via the backend ────────────────────────

export interface CheckoutItem {
  name: string;
  /** Amount in CENTS (integer). */
  amount: number;
  quantity: number;
}

/**
 * Opens Stripe hosted checkout in the in-app browser. Resolves when the browser
 * closes — ALWAYS re-check payment/access state afterwards ('/merci' confirms).
 * The return deep links are derived from the runtime scheme (never hardcoded,
 * so they also work inside Expo Go) and route to the baked '/merci' and
 * '/annule' screens. Call from a try/catch and render the error in the UI.
 */
export async function startCheckout(input: {
  items: CheckoutItem[];
  currency?: string;
}): Promise<void> {
  const successFull = Linking.createURL('merci');
  const cancelFull = Linking.createURL('annule');
  const scheme = successFull.split('://')[0];
  const successPath = successFull.split('://').slice(1).join('://');
  const cancelPath = cancelFull.split('://').slice(1).join('://');

  const data = await backendPost<{ url?: string }>('/api/mobile/stripe/checkout', {
    items: input.items,
    currency: input.currency ?? 'eur',
    scheme,
    successPath,
    cancelPath,
  });
  if (!data.url) throw new Error('Échec de la création du paiement.');
  await WebBrowser.openBrowserAsync(data.url);
}

// ── Storage — S3 uploads via backend presign ─────────────────────────────────

export interface PresignedUpload {
  uploadUrl: string;
  publicUrl: string;
  headers?: Record<string, string>;
}

/**
 * Uploads a picked file (expo-image-picker asset URI) and returns its public
 * URL. Persist that URL on a row (e.g. Supabase) and render it with
 * <Image source={{ uri }} />.
 */
export async function uploadFile(fileUri: string, opts: {
  filename: string;
  contentType: string;
}): Promise<string> {
  const ticket = await backendPost<PresignedUpload>('/api/mobile/storage/presign', {
    filename: opts.filename,
    contentType: opts.contentType,
  });
  if (!ticket.uploadUrl || !ticket.publicUrl) throw new Error("Échec de la préparation de l'envoi.");

  const blob = await (await fetch(fileUri)).blob();
  const put = await fetch(ticket.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': opts.contentType, ...(ticket.headers ?? {}) },
    body: blob,
  });
  if (!put.ok) throw new Error(`L'envoi du fichier a échoué (${put.status}).`);
  return ticket.publicUrl;
}

# Excelsior Express Mobile — agent contract

This is a live Expo SDK 54 application using Expo Router, React Native, NativeWind, TypeScript and Supabase. All user-facing text is French. Packages, lockfiles and deterministic platform files are read-only.

## Read-only platform plumbing

- `app/_layout.tsx`, `app/(auth)/*` and `lib/supabase/auth.tsx`: working Supabase email/password session flow.
- `lib/supabase/client.ts`: the single on-device Supabase client.
- `lib/backend/client.ts`: hosted payments and credential-free uploads.
- `package.json`, lockfiles and environment files: never edit them.

Never add Clerk, another auth provider, raw Stripe/AWS credentials or a second Supabase client. Authentication is Supabase email/password. Read identity from `useSupabaseAuth().user` or `supabase.auth.getUser()`; never trust an id supplied by UI state.

## Database and RLS

Every table is prefixed with `EXPO_PUBLIC_APP_ID` and registered in `lib/supabase/tables.ts`. Schema changes are new append-only `supabase/migrations/NNNN_slug.sql` files. Never edit an applied migration or run SQL yourself.

User-owned rows use a UUID owner (`user_id uuid not null default auth.uid() references auth.users(id) on delete cascade`) and owner-scoped RLS. Every policy must compare its owner column with `auth.uid()` in `USING` and/or `WITH CHECK`. Permissive `USING (true)` policies, Clerk text ids, functions, triggers, extensions, roles, DROP TABLE, TRUNCATE, `DO $$`, SECURITY DEFINER and other apps' relations are forbidden.

The platform applies migrations after each editing turn. Device reads/writes use the baked client and the authenticated Supabase session, so database authorization remains enforced even if a screen is bypassed.

## Editing

Use React Native primitives and Expo-compatible libraries already installed. Do not use HTML, browser-only APIs or remote placeholder assets. Keep the app compatible with Expo Go and Expo web. `constants/Colors.ts` is the shared theme source; its 9 values are chosen per app at build time (a dark base is allowed) and the status bar adapts to the background luminance; auth screens and the shell consume it automatically. Keep the file's shape (the 9 keys, default export) intact.

`components/ExpressScreen.tsx`, `components/AuthAction.tsx`, `app/_layout.tsx`, `app/(auth)/*`, `lib/supabase/auth.tsx` and the initial `app/(tabs)/_layout.tsx` are deterministic platform plumbing. The Express build owns only the visual content of `app/(tabs)/index.tsx`; it must render through `ExpressScreen` and must not add its own SafeAreaView, vertical ScrollView, footer, auth control or tab bar. After the initial build, OpenCode may add real routes and feature logic in response to the user's explicit editor requests, but it must keep safe-area ownership unambiguous and use `react-native-safe-area-context`.

The visual stack includes `expo-linear-gradient`, `expo-blur`, `react-native-svg`, `react-native-reanimated` and `@expo/vector-icons`. This project uses NativeWind: keep class names literal, use `gap-*` instead of unreliable `space-x-*`/`space-y-*`, compose layouts with React Native Flexbox rather than CSS Grid, and never use browser-only hover/group/cursor/fixed/sticky/filter utilities. Use `BlurView` and `LinearGradient` for those effects, put dynamic values in `style` or component props, and style third-party visual components through `style` or a NativeWind-styled wrapping `View` instead of assuming they consume `className`.

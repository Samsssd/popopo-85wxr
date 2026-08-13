// Payment SUCCESS deep-link target ('/merci') — pre-baked. Stripe checkout
// returns here via the scheme derived in lib/backend/client.ts. Closes the
// lingering in-app browser tab and lets the user continue. Confirm the order
// here (flip pending → paid) when your app tracks one.
import * as WebBrowser from 'expo-web-browser';
import { Link, Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/Text';

export default function PaymentSuccessScreen() {
  useEffect(() => {
    WebBrowser.dismissBrowser().catch(() => {});
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Stack.Screen options={{ headerShown: false }} />
      <View className="flex-1 items-center justify-center gap-3 p-6">
        <Text className="text-5xl">🎉</Text>
        <Text className="font-sans-bold text-2xl text-neutral-900">Merci !</Text>
        <Text className="text-center text-base text-neutral-500">
          Votre paiement a bien été pris en compte.
        </Text>
        <Link href="/" replace className="mt-4">
          <Text className="font-sans-semibold text-base text-neutral-900">
            Revenir à l&apos;accueil
          </Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}

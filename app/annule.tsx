// Payment CANCEL deep-link target ('/annule') — pre-baked. Closes the
// lingering in-app browser tab; nothing was charged.
import * as WebBrowser from 'expo-web-browser';
import { Link, Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/Text';

export default function PaymentCancelScreen() {
  useEffect(() => {
    WebBrowser.dismissBrowser().catch(() => {});
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Stack.Screen options={{ headerShown: false }} />
      <View className="flex-1 items-center justify-center gap-3 p-6">
        <Text className="font-sans-bold text-2xl text-neutral-900">Paiement annulé</Text>
        <Text className="text-center text-base text-neutral-500">
          Aucun montant n&apos;a été débité. Vous pouvez réessayer à tout moment.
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

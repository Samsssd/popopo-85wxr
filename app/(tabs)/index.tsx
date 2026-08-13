import React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/Text';
import { ExpressScreen } from '@/components/ExpressScreen';
import Colors from '@/constants/Colors';

export default function HomeScreen() {
  const colors = Colors.light;
  return (
    <ExpressScreen>
      <View className="flex-1 justify-center gap-3 py-8">
        <Text className="font-sans-bold text-3xl" style={{ color: colors.text }}>Bienvenue</Text>
        <Text className="text-base leading-6" style={{ color: colors.muted }}>
          Votre expérience mobile commence ici.
        </Text>
      </View>
    </ExpressScreen>
  );
}

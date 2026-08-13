import React, { type PropsWithChildren } from 'react';
import {
  ScrollView,
  type StyleProp,
  type ViewStyle,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/Text';
import { AuthAction } from '@/components/AuthAction';
import { APP_NAME } from '@/constants/AppConfig';
import Colors from '@/constants/Colors';

interface ExpressScreenProps extends PropsWithChildren {
  contentContainerStyle?: StyleProp<ViewStyle>;
  testID?: string;
}

export function ExpressScreen({ children, contentContainerStyle, testID }: ExpressScreenProps) {
  const colors = Colors.light;
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      className="flex-1"
      style={{ backgroundColor: colors.background }}
      testID={testID}>
      <View
        className="min-h-16 flex-row items-center justify-between gap-3 border-b px-5 py-2"
        style={{ borderColor: colors.border, backgroundColor: colors.background }}>
        <Text numberOfLines={2} className="min-w-0 flex-1 font-sans-bold text-lg" style={{ color: colors.text }}>
          {APP_NAME}
        </Text>
        <AuthAction />
      </View>
      <ScrollView
        className="flex-1"
        contentContainerStyle={[
          // Content sits flush under the fixed header (no top padding) so a
          // full-bleed hero never leaves a background-colored gap below the
          // header; screens that want breathing room add their own top spacing.
          { flexGrow: 1, paddingHorizontal: 20, paddingTop: 0, paddingBottom: 24 },
          contentContainerStyle,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

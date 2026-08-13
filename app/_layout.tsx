import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  Outfit_800ExtraBold,
  Outfit_900Black,
} from '@expo-google-fonts/outfit';
import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../global.css';

import Colors from '@/constants/Colors';
import { FONT_SEMIBOLD } from '@/constants/fonts';
import { SupabaseAuthProvider } from '@/lib/supabase/auth';

export { ErrorBoundary } from 'expo-router';
export const unstable_settings = { initialRouteName: '(tabs)' };
SplashScreen.preventAutoHideAsync();
const queryClient = new QueryClient();

// The palette is chosen per app (constants/Colors.ts), so the status bar must
// follow the background luminance: dark glyphs on a light base, light on a dark
// base. WCAG relative luminance, > 0.5 → light background.
function statusBarStyleForBackground(hex: string): 'dark' | 'light' {
  const value = hex.replace('#', '');
  const channel = (start: number) => {
    const c = parseInt(value.slice(start, start + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
  return luminance > 0.5 ? 'dark' : 'light';
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    Outfit_900Black,
  });
  useEffect(() => { if (error) throw error; }, [error]);
  useEffect(() => { if (loaded) void SplashScreen.hideAsync(); }, [loaded]);
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <SupabaseAuthProvider>
          <ThemeProvider value={DefaultTheme}>
            <StatusBar style={statusBarStyleForBackground(Colors.light.background)} />
            <Stack screenOptions={{ headerTitleStyle: { fontFamily: FONT_SEMIBOLD } }}>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="(auth)" options={{ headerShown: false, presentation: 'modal' }} />
            </Stack>
          </ThemeProvider>
        </SupabaseAuthProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

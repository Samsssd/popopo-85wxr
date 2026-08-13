import { Redirect, Stack } from 'expo-router';

import { useSupabaseAuth } from '@/lib/supabase/auth';

export default function AuthLayout() {
  const { session, loading } = useSupabaseAuth();
  if (loading) return null;
  if (session) return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}

import { Link } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { Text } from '@/components/Text';
import Colors from '@/constants/Colors';
import { useSupabaseAuth } from '@/lib/supabase/auth';

export function AuthAction() {
  const { loading, user, signOut } = useSupabaseAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const colors = Colors.light;

  if (loading) return <ActivityIndicator color={colors.tint} accessibilityLabel="Chargement du compte" />;

  if (!user) {
    return (
      <Link href="/sign-in" asChild>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Se connecter"
          className="min-h-11 justify-center rounded-full px-4 active:opacity-75"
          style={{ backgroundColor: colors.tint }}>
          <Text className="font-sans-semibold text-sm text-white">Se connecter</Text>
        </Pressable>
      </Link>
    );
  }

  const submit = async () => {
    if (pending) return;
    setPending(true);
    setError('');
    try {
      await signOut();
    } catch (value: unknown) {
      setError(value instanceof Error ? value.message : 'Déconnexion impossible.');
    } finally {
      setPending(false);
    }
  };

  return (
    <View className="min-w-0 flex-shrink items-end gap-1" style={{ maxWidth: 180 }}>
      <Text numberOfLines={1} className="text-xs" style={{ color: colors.muted }}>
        {user.email || 'Compte connecté'}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Se déconnecter"
        onPress={submit}
        disabled={pending}
        className="min-h-11 justify-center rounded-full border px-4 active:opacity-75 disabled:opacity-50"
        style={{ borderColor: colors.border, backgroundColor: colors.surface }}>
        {pending ? <ActivityIndicator color={colors.tint} /> : (
          <Text className="font-sans-semibold text-sm" style={{ color: colors.text }}>Se déconnecter</Text>
        )}
      </Pressable>
      {error ? <Text accessibilityRole="alert" className="text-right text-xs text-red-600">{error}</Text> : null}
    </View>
  );
}

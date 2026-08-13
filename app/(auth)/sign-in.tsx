import { Link, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/Text';
import Colors from '@/constants/Colors';
import { supabase } from '@/lib/supabase/client';

export default function SignInScreen() {
  const router = useRouter();
  const passwordInput = useRef<TextInput>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const colors = Colors.light;

  const submit = async () => {
    if (pending || !email.trim() || !password) return;
    setPending(true);
    setError('');
    try {
      const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (result.error) throw result.error;
      router.replace('/');
    } catch (value: unknown) {
      setError(value instanceof Error ? value.message : 'Connexion impossible.');
    } finally {
      setPending(false);
    }
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="gap-4">
            <Text accessibilityRole="header" className="font-sans-bold text-3xl" style={{ color: colors.text }}>
              Connexion
            </Text>
            <Text className="text-base leading-6" style={{ color: colors.muted }}>
              Retrouvez votre espace avec votre e-mail et votre mot de passe.
            </Text>
            <TextInput
              accessibilityLabel="Adresse e-mail"
              className="min-h-12 rounded-2xl border px-4 py-3.5 text-base"
              style={{ borderColor: colors.border, backgroundColor: colors.surface, color: colors.text }}
              placeholder="vous@exemple.fr"
              placeholderTextColor={colors.muted}
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              keyboardType="email-address"
              returnKeyType="next"
              value={email}
              onChangeText={setEmail}
              onSubmitEditing={() => passwordInput.current?.focus()}
            />
            <TextInput
              ref={passwordInput}
              accessibilityLabel="Mot de passe"
              className="min-h-12 rounded-2xl border px-4 py-3.5 text-base"
              style={{ borderColor: colors.border, backgroundColor: colors.surface, color: colors.text }}
              placeholder="Mot de passe"
              placeholderTextColor={colors.muted}
              autoCapitalize="none"
              autoComplete="password"
              textContentType="password"
              secureTextEntry
              returnKeyType="done"
              value={password}
              onChangeText={setPassword}
              onSubmitEditing={() => void submit()}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Se connecter"
              onPress={() => void submit()}
              disabled={pending || !email.trim() || !password}
              className="min-h-12 items-center justify-center rounded-2xl px-4 active:opacity-80 disabled:opacity-50"
              style={{ backgroundColor: colors.tint }}>
              {pending ? <ActivityIndicator color="#ffffff" /> : (
                <Text className="font-sans-semibold text-base text-white">Se connecter</Text>
              )}
            </Pressable>
            {error ? (
              <Text accessibilityRole="alert" className="text-center text-sm text-red-600">{error}</Text>
            ) : null}
            <View className="flex-row flex-wrap justify-center gap-1">
              <Text className="text-sm" style={{ color: colors.muted }}>Pas encore de compte ?</Text>
              <Link href="/sign-up">
                <Text className="font-sans-semibold text-sm" style={{ color: colors.tint }}>Créer un compte</Text>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

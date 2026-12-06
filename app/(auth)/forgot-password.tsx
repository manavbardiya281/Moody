import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react-native';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.trim().length > 0) {
      setSubmitted(true);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <ArrowLeft size={20} color={isDark ? colors.darkTextPrimary : colors.textPrimary} />
        <Text style={[styles.backText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Back to Login
        </Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={[styles.title, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Reset Password 🔑
        </Text>
        <Text style={[styles.subtitle, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          Enter your registered email address and we'll send you recovery instructions.
        </Text>
      </View>

      <GlassCard style={styles.card}>
        {submitted ? (
          <View style={styles.successState}>
            <CheckCircle size={48} color={colors.success} style={{ marginBottom: spacing.md }} />
            <Text style={[styles.successTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              Check your Inbox
            </Text>
            <Text style={[styles.successDesc, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              We sent a password reset link to <Text style={{ fontWeight: '700' }}>{email}</Text>
            </Text>

            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: colors.primary, marginTop: spacing.lg }]}
              onPress={() => router.replace('/(auth)/login' as any)}
            >
              <Text style={styles.actionBtnText}>Return to Login</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                Email Address
              </Text>
              <View style={[styles.inputWrapper, { borderColor: isDark ? colors.darkBorder : colors.border }]}>
                <Mail size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                <TextInput
                  style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                  placeholder="you@example.com"
                  placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: colors.primary }]}
              onPress={handleSubmit}
              activeOpacity={0.85}
            >
              <Text style={styles.actionBtnText}>Send Reset Link</Text>
            </TouchableOpacity>
          </View>
        )}
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.xl,
  },
  backText: {
    fontSize: 14,
    fontWeight: '600',
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    padding: spacing.xl,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
  },
  actionBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  successState: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  successDesc: {
    fontSize: 14,
    textAlign: 'center',
  },
});

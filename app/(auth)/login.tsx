import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react-native';
import { useAuth } from '@/src/context/AuthContext';
import { ApiError } from '@/src/services/api';

interface FieldErrors {
  email?: string;
  password?: string;
  general?: string;
}

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (field: 'email' | 'password', value: string): string | undefined => {
    if (field === 'email') {
      if (!value.trim()) return 'Email is required';
      if (!emailRegex.test(value.trim())) return 'Please enter a valid email address';
    }
    if (field === 'password') {
      if (!value) return 'Password is required';
      if (value.length < 6) return 'Password must be at least 6 characters';
    }
    return undefined;
  };

  const validateAll = (): boolean => {
    const emailErr = validateField('email', email);
    const passwordErr = validateField('password', password);
    setErrors({ email: emailErr, password: passwordErr });
    setTouched({ email: true, password: true });
    return !emailErr && !passwordErr;
  };

  const handleBlur = (field: 'email' | 'password', value: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: err }));
  };

  const parseApiError = (e: unknown): string => {
    if (e instanceof ApiError) {
      if (e.data?.message) return e.data.message;
      if (typeof e.data === 'string') return e.data;
      return e.message;
    }
    if (e instanceof Error) return e.message;
    return 'Something went wrong. Please try again.';
  };

  const handleLogin = async () => {
    if (!validateAll()) return;

    setLoading(true);
    setErrors({});
    try {
      await login(email.trim(), password);
      router.replace('/(tabs)/home' as any);
    } catch (e) {
      const msg = parseApiError(e);
      setErrors({ general: msg });
    } finally {
      setLoading(false);
    }
  };

  const inputBorderColor = (field: 'email' | 'password') => {
    if (touched[field] && errors[field]) return colors.danger;
    if (touched[field] && !errors[field] && (field === 'email' ? email : password)) return colors.success;
    return isDark ? colors.darkBorder : colors.border;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Hero */}
        <View style={styles.heroSection}>
          <View style={styles.brainCircle}>
            <Text style={styles.brainEmoji}>🧠</Text>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>AI</Text>
            </View>
          </View>
          <Text style={[styles.heroTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Welcome Back 👋
          </Text>
          <Text style={[styles.heroSubtitle, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            Continue your wellness journey
          </Text>
        </View>

        {/* Form Card */}
        <GlassCard style={styles.formCard}>

          {/* Global Error Banner */}
          {errors.general ? (
            <View style={styles.errorBanner}>
              <AlertCircle size={16} color={colors.danger} />
              <Text style={styles.errorBannerText}>{errors.general}</Text>
            </View>
          ) : null}

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Email Address
            </Text>
            <View style={[styles.inputWrapper, { borderColor: inputBorderColor('email') }]}>
              <Mail size={20} color={touched.email && errors.email ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
              <TextInput
                style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                placeholder="you@example.com"
                placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                value={email}
                onChangeText={(v) => {
                  setEmail(v);
                  if (touched.email) setErrors(p => ({ ...p, email: validateField('email', v) }));
                }}
                onBlur={() => handleBlur('email', email)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            {touched.email && errors.email ? (
              <Text style={styles.fieldError}>{errors.email}</Text>
            ) : null}
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Password
            </Text>
            <View style={[styles.inputWrapper, { borderColor: inputBorderColor('password') }]}>
              <Lock size={20} color={touched.password && errors.password ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
              <TextInput
                style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                placeholder="••••••••"
                placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                value={password}
                onChangeText={(v) => {
                  setPassword(v);
                  if (touched.password) setErrors(p => ({ ...p, password: validateField('password', v) }));
                }}
                onBlur={() => handleBlur('password', password)}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                {showPassword
                  ? <EyeOff size={20} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                  : <Eye size={20} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                }
              </TouchableOpacity>
            </View>
            {touched.password && errors.password ? (
              <Text style={styles.fieldError}>{errors.password}</Text>
            ) : null}
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            style={styles.forgotBtn}
            onPress={() => router.push('/(auth)/forgot-password' as any)}
          >
            <Text style={[styles.forgotText, { color: colors.primary }]}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.loginBtnText}>Login</Text>
                <ArrowRight size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: isDark ? colors.darkBorder : colors.border }]} />
            <Text style={[styles.dividerText, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
              OR
            </Text>
            <View style={[styles.dividerLine, { backgroundColor: isDark ? colors.darkBorder : colors.border }]} />
          </View>

          {/* Social Buttons */}
          <TouchableOpacity
            style={[styles.socialBtn, { borderColor: isDark ? colors.darkBorder : colors.border }]}
            activeOpacity={0.7}
          >
            <Text style={styles.socialIcon}>🌐</Text>
            <Text style={[styles.socialBtnText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              Continue with Google
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.socialBtn, { borderColor: isDark ? colors.darkBorder : colors.border, marginTop: spacing.sm }]}
            activeOpacity={0.7}
          >
            <Text style={styles.socialIcon}>🍎</Text>
            <Text style={[styles.socialBtnText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              Continue with Apple
            </Text>
          </TouchableOpacity>
        </GlassCard>

        {/* Register Redirect */}
        <View style={styles.registerRow}>
          <Text style={{ color: isDark ? colors.darkTextSecondary : colors.textSecondary }}>
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/register' as any)}>
            <Text style={[styles.registerLink, { color: colors.primary }]}>Register</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footerRow}>
          <Text style={[styles.footerText, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
            Privacy Policy  •  Terms of Service
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  brainCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.primaryLight,
  },
  brainEmoji: { fontSize: 44 },
  aiBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: colors.secondary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  aiBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  heroTitle: { fontSize: 28, fontWeight: '800', marginBottom: 6 },
  heroSubtitle: { fontSize: 15 },
  formCard: {
    padding: spacing.xl,
    marginBottom: spacing.xl,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: spacing.md,
  },
  errorBannerText: {
    color: colors.danger,
    fontSize: 13,
    flex: 1,
    fontWeight: '500',
  },
  inputGroup: { marginBottom: spacing.md },
  inputLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  input: { flex: 1, fontSize: 15 },
  fieldError: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
    fontWeight: '500',
  },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: spacing.lg },
  forgotText: { fontSize: 13, fontWeight: '600' },
  loginBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  loginBtnDisabled: { opacity: 0.65 },
  loginBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  dividerLine: { flex: 1, height: 1 },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    fontWeight: '600',
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
  },
  socialIcon: { fontSize: 18 },
  socialBtnText: { fontSize: 14, fontWeight: '600' },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  registerLink: { fontWeight: '700' },
  footerRow: { alignItems: 'center' },
  footerText: { fontSize: 12 },
});

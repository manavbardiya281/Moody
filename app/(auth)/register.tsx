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
  Modal,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import {
  User,
  Mail,
  Phone,
  Lock,
  ChevronDown,
  ChevronUp,
  Check,
  ShieldAlert,
  AlertCircle,
  ChevronRight,
} from 'lucide-react-native';
import { useAuth } from '@/src/context/AuthContext';
import { ApiError } from '@/src/services/api';

// ─── Gender Options ──────────────────────────────────────────────────────────
const GENDER_OPTIONS = [
  { label: 'Male', emoji: '♂️' },
  { label: 'Female', emoji: '♀️' },
  { label: 'Non-Binary', emoji: '⚧️' },
  { label: 'Prefer not to say', emoji: '🔒' },
  { label: 'Other', emoji: '✨' },
];

// ─── Types ───────────────────────────────────────────────────────────────────
interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s\-()]{7,20}$/;

export default function RegisterScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { register } = useAuth();

  // ── Form Fields ────────────────────────────────────────────────────────────
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [country, setCountry] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ── Optional Section ───────────────────────────────────────────────────────
  const [showOptional, setShowOptional] = useState(false);
  const [emergencyContact, setEmergencyContact] = useState('');
  const [guardianEmail, setGuardianEmail] = useState('');

  // ── Gender Dropdown ────────────────────────────────────────────────────────
  const [genderModalVisible, setGenderModalVisible] = useState(false);

  // ── Agreement & State ──────────────────────────────────────────────────────
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // ── Validation ─────────────────────────────────────────────────────────────
  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    switch (field) {
      case 'fullName':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return undefined;
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!EMAIL_REGEX.test(value.trim())) return 'Please enter a valid email address';
        return undefined;
      case 'phone':
        if (value && !PHONE_REGEX.test(value)) return 'Please enter a valid phone number';
        return undefined;
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 6) return 'Password must be at least 6 characters';
        if (!/[A-Za-z]/.test(value)) return 'Password must contain at least one letter';
        return undefined;
      case 'confirmPassword':
        if (!value) return 'Please confirm your password';
        if (value !== password) return 'Passwords do not match';
        return undefined;
      default:
        return undefined;
    }
  };

  const validateAll = (): boolean => {
    const newErrors: FieldErrors = {
      fullName: validateField('fullName', fullName),
      email: validateField('email', email),
      phone: validateField('phone', phone),
      password: validateField('password', password),
      confirmPassword: validateField('confirmPassword', confirmPassword),
    };
    setErrors(newErrors);
    setTouched({ fullName: true, email: true, phone: true, password: true, confirmPassword: true });
    return !Object.values(newErrors).some(Boolean);
  };

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: err }));
  };

  const inputBorderColor = (field: keyof FieldErrors, value?: string) => {
    if (touched[field] && errors[field]) return colors.danger;
    if (touched[field] && !errors[field] && value) return colors.success;
    return isDark ? colors.darkBorder : colors.border;
  };

  const parseApiError = (e: unknown): string => {
    if (e instanceof ApiError) {
      if (e.data?.message) return e.data.message;
      if (e.data?.errors) {
        const fieldErrors = e.data.errors as Record<string, string>;
        return Object.values(fieldErrors).join('\n');
      }
      if (typeof e.data === 'string') return e.data;
      return e.message;
    }
    if (e instanceof Error) return e.message;
    return 'Something went wrong. Please try again.';
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleRegister = async () => {
    if (!validateAll()) return;
    if (!agreed) {
      setErrors(prev => ({
        ...prev,
        general: 'Please accept the Privacy Policy & Terms of Service to continue.',
      }));
      return;
    }

    setLoading(true);
    setErrors({});
    try {
      await register({
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        password,
        gender: gender || undefined,
        age: age ? parseInt(age, 10) : undefined,
        country: country.trim() || undefined,
        emergencyContact: emergencyContact.trim() || undefined,
        guardianEmail: guardianEmail.trim() || undefined,
      });
      router.replace('/(tabs)/home' as any);
    } catch (e) {
      const msg = parseApiError(e);
      setErrors({ general: msg });
    } finally {
      setLoading(false);
    }
  };

  // ── Password Strength ──────────────────────────────────────────────────────
  const getPasswordStrength = () => {
    if (!password) return null;
    if (password.length < 6) return { level: 'Weak', color: colors.danger, width: '25%' };
    if (password.length < 10 || !/\d/.test(password)) return { level: 'Fair', color: colors.warning, width: '55%' };
    if (/[!@#$%^&*]/.test(password) && password.length >= 10) return { level: 'Strong', color: colors.success, width: '100%' };
    return { level: 'Good', color: colors.primary, width: '80%' };
  };

  const strength = getPasswordStrength();

  // ── Gender Picker Modal ────────────────────────────────────────────────────
  const GenderPickerModal = () => (
    <Modal
      visible={genderModalVisible}
      transparent
      animationType="fade"
      onRequestClose={() => setGenderModalVisible(false)}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setGenderModalVisible(false)}
      >
        <View style={[
          styles.modalSheet,
          { backgroundColor: isDark ? colors.darkCard : '#FFFFFF' }
        ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              Select Gender
            </Text>
            <View style={styles.modalDivider} />
          </View>
          <FlatList
            data={GENDER_OPTIONS}
            keyExtractor={(item) => item.label}
            scrollEnabled={false}
            renderItem={({ item }) => {
              const isSelected = gender === item.label;
              return (
                <TouchableOpacity
                  style={[
                    styles.genderOption,
                    isSelected && {
                      backgroundColor: 'rgba(99, 102, 241, 0.1)',
                      borderColor: colors.primary,
                    },
                    { borderColor: isSelected ? colors.primary : isDark ? colors.darkBorder : colors.border },
                  ]}
                  onPress={() => {
                    setGender(item.label);
                    setGenderModalVisible(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={styles.genderEmoji}>{item.emoji}</Text>
                  <Text style={[
                    styles.genderOptionText,
                    {
                      color: isSelected ? colors.primary : isDark ? colors.darkTextPrimary : colors.textPrimary,
                      fontWeight: isSelected ? '700' : '500',
                    }
                  ]}>
                    {item.label}
                  </Text>
                  {isSelected && <Check size={18} color={colors.primary} />}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}
    >
      <GenderPickerModal />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Create Account ✨
          </Text>
          <Text style={[styles.subtitle, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            Start your personalized mental wellness journey today
          </Text>
        </View>

        {/* Form Card */}
        <GlassCard style={styles.card}>

          {/* Global Error Banner */}
          {errors.general ? (
            <View style={styles.errorBanner}>
              <AlertCircle size={16} color={colors.danger} />
              <Text style={styles.errorBannerText}>{errors.general}</Text>
            </View>
          ) : null}

          {/* ── Full Name ── */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Full Name <Text style={styles.required}>*</Text>
            </Text>
            <View style={[styles.inputWrapper, { borderColor: inputBorderColor('fullName', fullName) }]}>
              <User size={18} color={touched.fullName && errors.fullName ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
              <TextInput
                style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                placeholder="Manav Sharma"
                placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                value={fullName}
                onChangeText={(v) => {
                  setFullName(v);
                  if (touched.fullName) setErrors(p => ({ ...p, fullName: validateField('fullName', v) }));
                }}
                onBlur={() => handleBlur('fullName', fullName)}
              />
            </View>
            {touched.fullName && errors.fullName ? <Text style={styles.fieldError}>{errors.fullName}</Text> : null}
          </View>

          {/* ── Email ── */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Email Address <Text style={styles.required}>*</Text>
            </Text>
            <View style={[styles.inputWrapper, { borderColor: inputBorderColor('email', email) }]}>
              <Mail size={18} color={touched.email && errors.email ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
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
            {touched.email && errors.email ? <Text style={styles.fieldError}>{errors.email}</Text> : null}
          </View>

          {/* ── Phone ── */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Phone Number
            </Text>
            <View style={[styles.inputWrapper, { borderColor: inputBorderColor('phone', phone) }]}>
              <Phone size={18} color={touched.phone && errors.phone ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
              <TextInput
                style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                placeholder="+1 (555) 000-0000"
                placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                value={phone}
                onChangeText={(v) => {
                  setPhone(v);
                  if (touched.phone) setErrors(p => ({ ...p, phone: validateField('phone', v) }));
                }}
                onBlur={() => handleBlur('phone', phone)}
                keyboardType="phone-pad"
              />
            </View>
            {touched.phone && errors.phone ? <Text style={styles.fieldError}>{errors.phone}</Text> : null}
          </View>

          {/* ── Password ── */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Password <Text style={styles.required}>*</Text>
            </Text>
            <View style={[styles.inputWrapper, { borderColor: inputBorderColor('password', password) }]}>
              <Lock size={18} color={touched.password && errors.password ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
              <TextInput
                style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                placeholder="Min. 6 characters"
                placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                value={password}
                onChangeText={(v) => {
                  setPassword(v);
                  if (touched.password) setErrors(p => ({ ...p, password: validateField('password', v) }));
                  if (touched.confirmPassword) setErrors(p => ({ ...p, confirmPassword: v !== confirmPassword ? 'Passwords do not match' : undefined }));
                }}
                onBlur={() => handleBlur('password', password)}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                {showPassword
                  ? <EyeOff size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                  : <Eye size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                }
              </TouchableOpacity>
            </View>
            {/* Password Strength Bar */}
            {strength && (
              <View style={styles.strengthContainer}>
                <View style={styles.strengthBar}>
                  <View style={[styles.strengthFill, { width: strength.width as any, backgroundColor: strength.color }]} />
                </View>
                <Text style={[styles.strengthLabel, { color: strength.color }]}>{strength.level}</Text>
              </View>
            )}
            {touched.password && errors.password ? <Text style={styles.fieldError}>{errors.password}</Text> : null}
          </View>

          {/* ── Confirm Password ── */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Confirm Password <Text style={styles.required}>*</Text>
            </Text>
            <View style={[styles.inputWrapper, { borderColor: inputBorderColor('confirmPassword', confirmPassword) }]}>
              <Lock size={18} color={touched.confirmPassword && errors.confirmPassword ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
              <TextInput
                style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                placeholder="••••••••"
                placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                value={confirmPassword}
                onChangeText={(v) => {
                  setConfirmPassword(v);
                  if (touched.confirmPassword) setErrors(p => ({ ...p, confirmPassword: validateField('confirmPassword', v) }));
                }}
                onBlur={() => handleBlur('confirmPassword', confirmPassword)}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                {showConfirmPassword
                  ? <EyeOff size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                  : <Eye size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                }
              </TouchableOpacity>
            </View>
            {touched.confirmPassword && errors.confirmPassword ? <Text style={styles.fieldError}>{errors.confirmPassword}</Text> : null}
          </View>

          {/* ── Age & Gender Row ── */}
          <View style={styles.rowGroup}>
            {/* Age */}
            <View style={[styles.inputGroup, { flex: 0.85 }]}>
              <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                Age
              </Text>
              <View style={[styles.inputWrapper, { borderColor: isDark ? colors.darkBorder : colors.border }]}>
                <TextInput
                  style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                  placeholder="24"
                  placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                  value={age}
                  onChangeText={setAge}
                  keyboardType="number-pad"
                />
              </View>
            </View>

            {/* Gender Dropdown */}
            <View style={[styles.inputGroup, { flex: 1.15 }]}>
              <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                Gender
              </Text>
              <TouchableOpacity
                style={[
                  styles.inputWrapper,
                  styles.dropdownWrapper,
                  {
                    borderColor: gender ? colors.primary : isDark ? colors.darkBorder : colors.border,
                    backgroundColor: gender ? 'rgba(99, 102, 241, 0.06)' : 'transparent',
                  }
                ]}
                onPress={() => setGenderModalVisible(true)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.dropdownText,
                  {
                    color: gender
                      ? isDark ? colors.darkTextPrimary : colors.textPrimary
                      : isDark ? colors.darkTextTertiary : colors.textPlaceholder,
                    flex: 1,
                  }
                ]}>
                  {gender || 'Select gender'}
                </Text>
                <ChevronDown size={18} color={gender ? colors.primary : isDark ? colors.darkTextTertiary : colors.textTertiary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* ── Country ── */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Country
            </Text>
            <View style={[styles.inputWrapper, { borderColor: isDark ? colors.darkBorder : colors.border }]}>
              <TextInput
                style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                placeholder="India, USA, UK..."
                placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                value={country}
                onChangeText={setCountry}
              />
            </View>
          </View>

          {/* ── Optional Emergency Details ── */}
          <TouchableOpacity
            style={[styles.accordionToggle, { borderColor: isDark ? colors.darkBorder : colors.border }]}
            onPress={() => setShowOptional(!showOptional)}
            activeOpacity={0.7}
          >
            <View style={styles.accordionHeaderLeft}>
              <ShieldAlert size={18} color={colors.secondary} />
              <Text style={[styles.accordionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Optional Emergency Details
              </Text>
            </View>
            {showOptional
              ? <ChevronUp size={18} color={colors.secondary} />
              : <ChevronDown size={18} color={colors.secondary} />
            }
          </TouchableOpacity>

          {showOptional && (
            <View style={styles.optionalContent}>
              <View style={styles.inputGroup}>
                <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  Emergency Contact Phone
                </Text>
                <View style={[styles.inputWrapper, { borderColor: isDark ? colors.darkBorder : colors.border }]}>
                  <Phone size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                  <TextInput
                    style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                    placeholder="+1 (555) 999-8888"
                    placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                    value={emergencyContact}
                    onChangeText={setEmergencyContact}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.label, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  Guardian / Loved One Email
                </Text>
                <View style={[styles.inputWrapper, { borderColor: isDark ? colors.darkBorder : colors.border }]}>
                  <Mail size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
                  <TextInput
                    style={[styles.input, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
                    placeholder="guardian@example.com"
                    placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
                    value={guardianEmail}
                    onChangeText={setGuardianEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>
            </View>
          )}

          {/* ── Agreement Checkbox ── */}
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgreed(!agreed)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.checkbox,
                {
                  borderColor: agreed ? colors.primary : isDark ? colors.darkBorder : colors.border,
                  backgroundColor: agreed ? colors.primary : 'transparent',
                },
              ]}
            >
              {agreed && <Check size={13} color="#FFFFFF" />}
            </View>
            <Text style={[styles.checkboxText, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              I agree to the{' '}
              <Text style={{ color: colors.primary, fontWeight: '700' }}>Privacy Policy</Text>
              {' '}and{' '}
              <Text style={{ color: colors.primary, fontWeight: '700' }}>Terms of Service</Text>
            </Text>
          </TouchableOpacity>

          {/* ── Submit Button ── */}
          <TouchableOpacity
            style={[styles.submitBtn, { backgroundColor: colors.primary }, loading && styles.submitBtnDisabled]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.submitBtnText}>Create Account</Text>
                <ChevronRight size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>
        </GlassCard>

        {/* Login Redirect */}
        <View style={styles.loginRow}>
          <Text style={{ color: isDark ? colors.darkTextSecondary : colors.textSecondary }}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login' as any)}>
            <Text style={[styles.loginLink, { color: colors.primary }]}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ─── Missing Icon Imports ─────────────────────────────────────────────────────
import { Eye, EyeOff } from 'lucide-react-native';

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: 50,
    paddingBottom: 40,
  },

  // ── Header ──
  header: { marginBottom: spacing.lg },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 6 },
  subtitle: { fontSize: 14, lineHeight: 20 },

  // ── Card ──
  card: { padding: spacing.xl, marginBottom: spacing.xl },

  // ── Error Banner ──
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
    lineHeight: 18,
  },

  // ── Inputs ──
  inputGroup: { marginBottom: spacing.md },
  rowGroup: { flexDirection: 'row', gap: 12 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  required: { color: colors.danger },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  input: { flex: 1, fontSize: 14 },
  fieldError: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
    fontWeight: '500',
  },

  // ── Dropdown ──
  dropdownWrapper: { paddingRight: 10 },
  dropdownText: { fontSize: 14 },

  // ── Password Strength ──
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  strengthFill: {
    height: '100%',
    borderRadius: 2,
  },
  strengthLabel: {
    fontSize: 11,
    fontWeight: '700',
    width: 46,
    textAlign: 'right',
  },

  // ── Accordion ──
  accordionToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 14,
    marginVertical: spacing.sm,
    backgroundColor: 'rgba(139, 92, 246, 0.05)',
  },
  accordionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accordionTitle: { fontSize: 13, fontWeight: '700' },
  optionalContent: { marginTop: 4 },

  // ── Checkbox ──
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxText: { flex: 1, fontSize: 12, lineHeight: 18 },

  // ── Submit Button ──
  submitBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  submitBtnDisabled: { opacity: 0.65 },
  submitBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },

  // ── Login Redirect ──
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  loginLink: { fontWeight: '700' },

  // ── Gender Modal ──
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
    textAlign: 'center',
  },
  modalDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 16,
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  genderEmoji: { fontSize: 20, width: 28, textAlign: 'center' },
  genderOptionText: { fontSize: 15, flex: 1 },
});

/**
 * MoodSync AI - Color Palette & Theme System
 * Style: Modern • Calm • AI • Healthcare • Glassmorphism
 */

export const colors = {
  // Primary Colors (Indigo & Purple)
  primary: '#6366F1', // Indigo
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',
  primaryBg: '#EEF2FF',

  // Secondary Colors
  secondary: '#8B5CF6', // Purple
  secondaryLight: '#A78BFA',
  secondaryDark: '#7C3AED',
  secondaryBg: '#F5F3FF',

  // Status Colors
  success: '#10B981', // Teal / Emerald Green
  successLight: '#6EE7B7',
  successBg: '#ECFDF5',

  warning: '#F59E0B', // Amber
  warningLight: '#FCD34D',
  warningBg: '#FFFBEB',

  danger: '#EF4444', // Red
  dangerLight: '#FCA5A5',
  dangerBg: '#FEF2F2',

  // Neutral Colors
  white: '#FFFFFF',
  black: '#000000',

  // Light Mode Backgrounds & Surfaces
  background: '#F8FAFC', // Slate 50
  backgroundSecondary: '#F1F5F9', // Slate 100
  surface: '#FFFFFF',
  surfaceSecondary: '#F8FAFC',
  border: '#E2E8F0', // Slate 200
  borderLight: '#F1F5F9', // Slate 100

  // Dark Mode Backgrounds & Surfaces
  darkBackground: '#0F172A', // Slate 900
  darkBackgroundSecondary: '#1E293B', // Slate 800
  darkSurface: '#1E293B', // Slate 800
  darkSurfaceSecondary: '#0F172A', // Slate 900
  darkBorder: '#334155', // Slate 700
  darkBorderLight: '#475569', // Slate 600

  // Text Colors
  textPrimary: '#0F172A', // Slate 900
  textSecondary: '#475569', // Slate 600
  textTertiary: '#94A3B8', // Slate 400
  textPlaceholder: '#CBD5E1', // Slate 300

  darkTextPrimary: '#F8FAFC', // Slate 50
  darkTextSecondary: '#CBD5E1', // Slate 300
  darkTextTertiary: '#94A3B8', // Slate 400

  // Mood Emotions Mapping
  mood: {
    excited: '#10B981', // Green
    happy: '#6366F1',   // Indigo
    neutral: '#F59E0B', // Amber
    sad: '#8B5CF6',     // Purple
    crying: '#3B82F6',  // Blue
    angry: '#EF4444',   // Red
    sleepy: '#64748B',  // Slate
  },

  // Glassmorphism overlays
  glass: {
    light: 'rgba(255, 255, 255, 0.75)',
    lightBorder: 'rgba(255, 255, 255, 0.4)',
    dark: 'rgba(30, 41, 59, 0.75)',
    darkBorder: 'rgba(255, 255, 255, 0.1)',
  },

  // Gradients
  gradients: {
    primary: ['#6366F1', '#8B5CF6'] as const,
    splash: ['#8B5CF6', '#6366F1', '#F8FAFC'] as const,
    splashDark: ['#8B5CF6', '#6366F1', '#0F172A'] as const,
    accent: ['#EC4899', '#8B5CF6'] as const,
    success: ['#10B981', '#14B8A6'] as const,
    sos: ['#EF4444', '#DC2626'] as const,
  },
};

export const theme = {
  light: {
    background: colors.background,
    backgroundSecondary: colors.backgroundSecondary,
    surface: colors.surface,
    surfaceSecondary: colors.surfaceSecondary,
    border: colors.border,
    borderLight: colors.borderLight,
    textPrimary: colors.textPrimary,
    textSecondary: colors.textSecondary,
    textTertiary: colors.textTertiary,
    textPlaceholder: colors.textPlaceholder,
  },
  dark: {
    background: colors.darkBackground,
    backgroundSecondary: colors.darkBackgroundSecondary,
    surface: colors.darkSurface,
    surfaceSecondary: colors.darkSurfaceSecondary,
    border: colors.darkBorder,
    borderLight: colors.darkBorderLight,
    textPrimary: colors.darkTextPrimary,
    textSecondary: colors.darkTextSecondary,
    textTertiary: colors.darkTextTertiary,
    textPlaceholder: colors.textPlaceholder,
  },
};

export type ColorScheme = 'light' | 'dark';
export type Theme = typeof theme.light;

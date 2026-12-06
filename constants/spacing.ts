/**
 * MoodSync AI - Spacing & Sizing System
 * Uses a base unit of 4px for consistent spacing
 */

// Base unit: 4px
const base = 4;

export const spacing = {
  // Extra small
  xs: base * 1, // 4px
  sm: base * 2, // 8px
  md: base * 3, // 12px
  lg: base * 4, // 16px
  xl: base * 5, // 20px
  '2xl': base * 6, // 24px
  '3xl': base * 7, // 28px
  '4xl': base * 8, // 32px
  '5xl': base * 10, // 40px
  '6xl': base * 12, // 48px
  '7xl': base * 14, // 56px
  '8xl': base * 16, // 64px
};

export const sizes = {
  // Icon sizes
  iconXs: 16,
  iconSm: 20,
  iconMd: 24,
  iconLg: 32,
  iconXl: 48,
  icon2xl: 64,

  // Avatar sizes
  avatarXs: 32,
  avatarSm: 40,
  avatarMd: 48,
  avatarLg: 56,
  avatarXl: 64,

  // Common sizes
  borderRadius: {
    none: 0,
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 20,
    '3xl': 24,
    full: 9999,
  },

  // Button sizes
  button: {
    small: {
      height: 32,
      paddingHorizontal: spacing.md,
      borderRadius: spacing.sm,
    },
    medium: {
      height: 40,
      paddingHorizontal: spacing.lg,
      borderRadius: spacing.md,
    },
    large: {
      height: 48,
      paddingHorizontal: spacing.xl,
      borderRadius: spacing.md,
    },
  },

  // Input sizes
  input: {
    small: {
      height: 32,
      paddingHorizontal: spacing.md,
      borderRadius: spacing.sm,
    },
    medium: {
      height: 40,
      paddingHorizontal: spacing.lg,
      borderRadius: spacing.md,
    },
    large: {
      height: 48,
      paddingHorizontal: spacing.lg,
      borderRadius: spacing.md,
    },
  },
};

// Shadow configurations for elevation
export const shadows = {
  none: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 12,
  },
};

// Animation durations (in ms)
export const durations = {
  fast: 150,
  normal: 250,
  slow: 350,
  slower: 500,
};

// Z-index levels
export const zIndex = {
  hide: -1,
  auto: 0,
  base: 10,
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  modal: 400,
  popover: 500,
  tooltip: 600,
  notification: 700,
};


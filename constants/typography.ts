/**
 * MoodSync AI - Typography System
 * Fonts: Poppins, Inter
 */

export const typography = {
  // Heading styles
  heading: {
    h1: {
      fontSize: 32,
      fontWeight: 700,
      lineHeight: 40,
    },
    h2: {
      fontSize: 28,
      fontWeight: 700,
      lineHeight: 36,
    },
    h3: {
      fontSize: 24,
      fontWeight: 600,
      lineHeight: 32,
    },
    h4: {
      fontSize: 20,
      fontWeight: 600,
      lineHeight: 28,
    },
    h5: {
      fontSize: 18,
      fontWeight: 600,
      lineHeight: 26,
    },
    h6: {
      fontSize: 16,
      fontWeight: 600,
      lineHeight: 24,
    },
  },

  // Body text styles
  body: {
    large: {
      fontSize: 16,
      fontWeight: 400,
      lineHeight: 24,
    },
    medium: {
      fontSize: 14,
      fontWeight: 400,
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: 400,
      lineHeight: 18,
    },
    xSmall: {
      fontSize: 11,
      fontWeight: 400,
      lineHeight: 16,
    },
  },

  // Label/Button text styles
  label: {
    large: {
      fontSize: 14,
      fontWeight: 600,
      lineHeight: 20,
    },
    medium: {
      fontSize: 13,
      fontWeight: 600,
      lineHeight: 18,
    },
    small: {
      fontSize: 12,
      fontWeight: 600,
      lineHeight: 16,
    },
  },

  // Caption/Helper text
  caption: {
    fontSize: 12,
    fontWeight: 400,
    lineHeight: 16,
  },

  // Overline text
  overline: {
    fontSize: 11,
    fontWeight: 600,
    lineHeight: 16,
    letterSpacing: 1.5,
  },
};

export type TypographyKey = keyof typeof typography;


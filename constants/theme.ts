/**
 * MoodSync AI - Design System
 * Re-exports all design tokens in one place
 *
 * Style: Modern • Calm • AI • Healthcare • Glassmorphism
 */

// Re-export design tokens. Provide a compatibility alias `Colors` for older imports
// that expect a `Colors` named export (some files import `{ Colors }`).
export { colors, theme, theme as Colors, type ColorScheme, type Theme } from './colors';
export { typography, type TypographyKey } from './typography';
export { spacing, sizes, shadows, durations, zIndex } from './spacing';

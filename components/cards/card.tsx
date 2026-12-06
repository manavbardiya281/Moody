/**
 * MoodSync AI - Card Component
 * Reusable card with elevation, padding, and glass morphism effect
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, Platform, TouchableOpacity } from 'react-native';
import { colors, spacing, shadows, sizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevation?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  padding?: number;
  borderRadius?: number;
  glass?: boolean;
  onPress?: () => void;
  disabled?: boolean;
}

export function Card({
  children,
  style,
  elevation = 'sm',
  padding = spacing.lg,
  borderRadius = sizes.borderRadius.lg,
  glass = false,
  onPress,
  disabled = false,
}: CardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const getBackgroundColor = () => {
    if (glass) {
      return isDark ? colors.glass.dark : colors.glass.light;
    }
    return isDark ? colors.darkSurface : colors.surface;
  };

  const getBorderColor = () => {
    if (glass) {
      return isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.2)';
    }
    return isDark ? colors.darkBorder : colors.border;
  };

  const cardStyle = [
    styles.card,
    {
      backgroundColor: getBackgroundColor(),
      padding,
      borderRadius,
      borderColor: getBorderColor(),
      ...shadows[elevation],
    },
    glass && styles.glassStyle,
    onPress && styles.pressable,
    style,
  ];

  const content = (
    <View style={cardStyle} {...(onPress && !disabled ? { accessible: true } : {})}>
      {children}
    </View>
  );

  if (onPress && !disabled) {
    return (
      <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  glassStyle: {
    backdropFilter: Platform.select({
      web: 'blur(10px)',
      default: undefined,
    }),
    borderWidth: 1,
  },
  pressable: {
    opacity: 1,
  },
});




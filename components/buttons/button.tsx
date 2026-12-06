/**
 * MoodSync AI - Button Component
 * Supports multiple variants: primary, secondary, text, danger
 */

import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator, ViewStyle, View } from 'react-native';
import { colors, spacing, sizes } from '@/constants/theme';
import { ThemedText } from '../themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'text' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  children: string;
  onPress: () => void;
  style?: ViewStyle;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  children,
  onPress,
  style,
  icon,
  fullWidth = false,
}: ButtonProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const getBackgroundColor = () => {
    if (disabled) {
      return isDark ? colors.darkBorder : colors.border;
    }

    switch (variant) {
      case 'primary':
        return colors.primary;
      case 'secondary':
        return isDark ? colors.darkSurfaceSecondary : colors.primaryBg;
      case 'text':
        return 'transparent';
      case 'danger':
        return colors.danger;
      default:
        return colors.primary;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary':
        return colors.white;
      case 'secondary':
        return colors.primary;
      case 'text':
        return colors.primary;
      case 'danger':
        return colors.white;
      default:
        return colors.white;
    }
  };

  const getSizeStyle = () => {
    const sizeConfig = sizes.button[size];
    return {
      height: sizeConfig.height,
      paddingHorizontal: sizeConfig.paddingHorizontal,
      borderRadius: sizeConfig.borderRadius,
    };
  };

  // Build style as a proper ViewStyle to satisfy TS and avoid unsupported 'gap'
  const inlineStyle: ViewStyle = {
    ...getSizeStyle(),
    backgroundColor: getBackgroundColor(),
    opacity: disabled ? 0.6 : 1,
    alignSelf: fullWidth ? 'stretch' : undefined,
  } as ViewStyle;

  const mergedBorder = variant === 'secondary' ? { borderWidth: 1, borderColor: colors.primary } : {};
  const finalStyle: any = {
    ...(StyleSheet.flatten(styles.button) as object),
    ...inlineStyle,
    ...mergedBorder,
    ...(style as object),
  };

  return (
    <TouchableOpacity onPress={onPress} disabled={disabled || loading} activeOpacity={0.7}>
      {loading ? (
        <View style={[finalStyle, { justifyContent: 'center', alignItems: 'center' }]}>
          <ActivityIndicator color={getTextColor()} size={size === 'small' ? 'small' : 'small'} />
        </View>
      ) : (
        <View style={finalStyle}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {icon && <View style={{ marginRight: spacing.sm }}>{icon}</View>}
            <ThemedText style={{ color: getTextColor(), fontWeight: 600 }}>{children}</ThemedText>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});




/**
 * MoodSync AI - Text Input Component
 * Supports password, email, and other text input types
 */

import React, { useState } from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  KeyboardTypeOptions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, sizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '../themed-text';

interface TextInputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  type?: 'text' | 'email' | 'password' | 'phone' | 'number';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  error?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: ViewStyle;
  inputStyle?: TextStyle;
}

export function TextInputField({
  label,
  placeholder,
  value,
  onChangeText,
  type = 'text',
  size = 'medium',
  disabled = false,
  error,
  icon,
  iconPosition = 'left',
  style,
  inputStyle,
}: TextInputProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const getInputConfig = () => {
    switch (type) {
      case 'email':
        return { keyboardType: 'email-address' as KeyboardTypeOptions, secureTextEntry: false, autoCapitalize: 'none' as const };
      case 'password':
        return { keyboardType: 'default' as KeyboardTypeOptions, secureTextEntry: !isPasswordVisible, autoCapitalize: 'none' as const };
      case 'phone':
        return { keyboardType: 'phone-pad' as KeyboardTypeOptions, secureTextEntry: false };
      case 'number':
        return { keyboardType: 'numeric' as KeyboardTypeOptions, secureTextEntry: false };
      default:
        return { keyboardType: 'default' as KeyboardTypeOptions, secureTextEntry: false };
    }
  };

  const getSizeStyle = () => {
    const sizeConfig = sizes.input[size];
    return {
      height: sizeConfig.height,
      paddingHorizontal: sizeConfig.paddingHorizontal,
      borderRadius: sizeConfig.borderRadius,
    };
  };

  const getBackgroundColor = () => {
    if (disabled) {
      return isDark ? colors.darkBorderLight : colors.borderLight;
    }
    return isDark ? colors.darkSurfaceSecondary : colors.surface;
  };

  const inputConfig = getInputConfig();

  return (
    <View style={style}>
      {label && (
        <ThemedText style={[styles.label, { marginBottom: spacing.sm }]}>
          {label}
        </ThemedText>
      )}

      <View
        style={[
          styles.container,
          getSizeStyle(),
          {
            backgroundColor: getBackgroundColor(),
            borderColor: error ? colors.danger : isDark ? colors.darkBorder : colors.border,
            borderWidth: error ? 1.5 : 1,
          },
        ]}
      >
        {icon && iconPosition === 'left' && <View style={styles.icon}>{icon}</View>}

        <TextInput
          style={[
            styles.input,
            {
              fontSize: 14,
              lineHeight: 20,
            },
            {
              color: isDark ? colors.darkTextPrimary : colors.textPrimary,
              paddingHorizontal: icon ? spacing.sm : spacing.md,
              flex: 1,
            },
            inputStyle,
          ]}
          placeholder={placeholder}
          placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textTertiary}
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          {...inputConfig}
        />

        {type === 'password' && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.icon}
          >
            {isPasswordVisible ? (
              <Feather name="eye-off" size={20} color={colors.textSecondary} />
            ) : (
              <Feather name="eye" size={20} color={colors.textSecondary} />
            )}
          </TouchableOpacity>
        )}

        {icon && iconPosition === 'right' && type !== 'password' && (
          <View style={styles.icon}>{icon}</View>
        )}
      </View>

      {error && (
        <ThemedText style={[styles.error, { marginTop: spacing.sm, color: colors.danger }]}>
          {error}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
  },
  label: {
    fontWeight: '600',
    fontSize: 14,
  },
  icon: {
    marginHorizontal: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    fontSize: 12,
    fontWeight: '500',
  },
});

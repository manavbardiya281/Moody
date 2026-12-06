import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: 'low' | 'medium' | 'high';
  bordered?: boolean;
}

export function GlassCard({ children, style, intensity = 'medium', bordered = true }: GlassCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const opacityMap = {
    low: isDark ? 'rgba(30, 41, 59, 0.45)' : 'rgba(255, 255, 255, 0.65)',
    medium: isDark ? 'rgba(30, 41, 59, 0.70)' : 'rgba(255, 255, 255, 0.85)',
    high: isDark ? 'rgba(30, 41, 59, 0.90)' : 'rgba(255, 255, 255, 0.95)',
  };

  const borderColor = isDark ? colors.glass.darkBorder : colors.glass.lightBorder;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: opacityMap[intensity],
          borderColor: bordered ? borderColor : 'transparent',
          borderWidth: bordered ? 1 : 0,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 18,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
  },
});

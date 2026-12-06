import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Check } from 'lucide-react-native';

export interface MoodOption {
  id: string;
  emoji: string;
  label: string;
  color: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  { id: 'excited', emoji: '😁', label: 'Excited', color: colors.mood.excited },
  { id: 'happy', emoji: '😊', label: 'Happy', color: colors.mood.happy },
  { id: 'neutral', emoji: '😐', label: 'Neutral', color: colors.mood.neutral },
  { id: 'sad', emoji: '😔', label: 'Sad', color: colors.mood.sad },
  { id: 'crying', emoji: '😭', label: 'Crying', color: colors.mood.crying },
  { id: 'angry', emoji: '😡', label: 'Angry', color: colors.mood.angry },
  { id: 'sleepy', emoji: '😴', label: 'Sleepy', color: colors.mood.sleepy },
];

interface MoodSelectorProps {
  onSelectMood?: (mood: MoodOption) => void;
  onSaveMood?: (selected: MoodOption) => void;
}

export function MoodSelector({ onSelectMood, onSaveMood }: MoodSelectorProps) {
  const [selectedId, setSelectedId] = useState<string>('happy');
  const [saved, setSaved] = useState<boolean>(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const selectedMood = MOOD_OPTIONS.find((m) => m.id === selectedId) || MOOD_OPTIONS[1];

  const handleSelect = (mood: MoodOption) => {
    setSelectedId(mood.id);
    setSaved(false);
    onSelectMood?.(mood);
  };

  const handleSave = () => {
    setSaved(true);
    onSaveMood?.(selectedMood);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
        How are you feeling today?
      </Text>

      <View style={styles.emojiRow}>
        {MOOD_OPTIONS.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              onPress={() => handleSelect(item)}
              style={styles.emojiTouch}
            >
              <View
                style={[
                  styles.emojiBubble,
                  isSelected && {
                    backgroundColor: item.color + '22',
                    borderColor: item.color,
                    borderWidth: 2,
                    transform: [{ scale: 1.15 }],
                  },
                ]}
              >
                <Text style={styles.emojiText}>{item.emoji}</Text>
              </View>
              <Text
                style={[
                  styles.label,
                  { color: isSelected ? item.color : isDark ? colors.darkTextTertiary : colors.textTertiary },
                  isSelected && { fontWeight: '700' },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          { backgroundColor: saved ? colors.success : colors.primary },
        ]}
        onPress={handleSave}
        activeOpacity={0.85}
      >
        <Text style={styles.saveButtonText}>
          {saved ? '✓ Mood Saved!' : `Save Mood (${selectedMood.label})`}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  emojiRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emojiTouch: {
    alignItems: 'center',
    flex: 1,
  },
  emojiBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.06)',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  emojiText: {
    fontSize: 22,
  },
  label: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
  saveButton: {
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});

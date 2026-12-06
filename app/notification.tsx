import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import { ArrowLeft, Bell, BookOpen, Sparkles, Award, ShieldAlert, Check } from 'lucide-react-native';

interface NotificationItem {
  id: string;
  type: 'journal' | 'ai' | 'achievement' | 'emergency' | 'reminder';
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    type: 'journal',
    title: 'Journal Reminder 📝',
    desc: "Don't forget to reflect on your day and log your evening mood.",
    time: '30m ago',
    read: false,
  },
  {
    id: '2',
    type: 'ai',
    title: 'AI Insight Available ✨',
    desc: 'Your stress levels decreased by 15% this week! Tap to see full AI report.',
    time: '2h ago',
    read: false,
  },
  {
    id: '3',
    type: 'achievement',
    title: 'Achievement Unlocked 🏆',
    desc: "Congratulations! You reached a 15-Day Mood Logging Streak.",
    time: '1d ago',
    read: true,
  },
  {
    id: '4',
    type: 'emergency',
    title: 'Emergency Check-in Ready 🚨',
    desc: 'Guardian notification settings are active. Your contacts are updated.',
    time: '2d ago',
    read: true,
  },
];

export default function NotificationScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'journal':
        return <BookOpen size={20} color={colors.primary} />;
      case 'ai':
        return <Sparkles size={20} color={colors.secondary} />;
      case 'achievement':
        return <Award size={20} color={colors.warning} />;
      case 'emergency':
        return <ShieldAlert size={20} color={colors.danger} />;
      default:
        return <Bell size={20} color={colors.primary} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft size={22} color={isDark ? colors.darkTextPrimary : colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Notifications 🔔
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {NOTIFICATIONS.map((item) => (
          <GlassCard key={item.id} style={styles.card}>
            <View style={styles.cardRow}>
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor:
                      item.type === 'emergency'
                        ? 'rgba(239, 68, 68, 0.15)'
                        : item.type === 'ai'
                        ? 'rgba(139, 92, 246, 0.15)'
                        : item.type === 'achievement'
                        ? 'rgba(245, 158, 11, 0.15)'
                        : 'rgba(99, 102, 241, 0.15)',
                  },
                ]}
              >
                {getIcon(item.type)}
              </View>

              <View style={styles.contentBox}>
                <View style={styles.titleRow}>
                  <Text style={[styles.title, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                    {item.title}
                  </Text>
                  <Text style={[styles.time, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                    {item.time}
                  </Text>
                </View>
                <Text style={[styles.desc, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  {item.desc}
                </Text>
              </View>
            </View>
          </GlassCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: 55,
    paddingBottom: spacing.md,
    gap: 12,
  },
  backBtn: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
  },
  card: {
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 14,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentBox: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
  },
  time: {
    fontSize: 11,
  },
  desc: {
    fontSize: 13,
    lineHeight: 18,
  },
});

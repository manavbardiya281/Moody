import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import { MoodSelector, MoodOption } from '@/components/mood/mood-selector';
import {
  Bell,
  User,
  Menu,
  Sparkles,
  Flame,
  BookOpen,
  LineChart,
  Bot,
  ShieldAlert,
  History,
  FileText,
  Users,
  Moon,
  Zap,
  Smile,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [currentMood, setCurrentMood] = useState<string>('Happy 😊');
  const [suggestionCompleted, setSuggestionCompleted] = useState(false);

  const quickActions = [
    { title: 'Journal', icon: BookOpen, color: colors.primary, route: '/(tabs)/journal' },
    { title: 'Analyze', icon: LineChart, color: colors.secondary, route: '/(tabs)/insights' },
    { title: 'AI Chat', icon: Bot, color: '#EC4899', route: '/(tabs)/ai' },
    { title: 'SOS', icon: ShieldAlert, color: colors.danger, route: '/sos' },
    { title: 'History', icon: History, color: '#3B82F6', route: '/(tabs)/journal' },
    { title: 'Reports', icon: FileText, color: '#10B981', route: '/(tabs)/insights' },
    { title: 'Family', icon: Users, color: '#F59E0B', route: '/(tabs)/profile' },
    { title: 'Profile', icon: User, color: '#8B5CF6', route: '/(tabs)/profile' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      {/* Top App Bar */}
      <View style={styles.appBar}>
        <TouchableOpacity style={styles.appBarIconBtn} activeOpacity={0.7}>
          <Menu size={22} color={isDark ? colors.darkTextPrimary : colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.appTitleContainer}>
          <Text style={styles.titleBrainEmoji}>🧠</Text>
          <Text style={[styles.appTitleText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            MoodSync AI
          </Text>
        </View>

        <View style={styles.appBarRightActions}>
          <TouchableOpacity
            style={styles.appBarIconBtn}
            activeOpacity={0.7}
            onPress={() => router.push('/notification' as any)}
          >
            <Bell size={22} color={isDark ? colors.darkTextPrimary : colors.textPrimary} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.avatarBtn}
            activeOpacity={0.7}
            onPress={() => router.push('/(tabs)/profile')}
          >
            <User size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Greeting Banner */}
        <View style={styles.greetingSection}>
          <View>
            <Text style={[styles.greetingSub, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Good Morning,
            </Text>
            <Text style={[styles.greetingName, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              Manav 🌞
            </Text>
          </View>

          {/* Mood Streak Widget */}
          <GlassCard style={styles.streakCard}>
            <View style={styles.streakRow}>
              <View style={styles.flameCircle}>
                <Flame size={20} color="#FF6B00" />
              </View>
              <View>
                <Text style={styles.streakNumber}>15 Day</Text>
                <Text style={[styles.streakLabel, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                  Streak 🔥
                </Text>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* AI Quote Card */}
        <GlassCard style={styles.quoteCard}>
          <View style={styles.quoteHeader}>
            <Sparkles size={18} color={colors.secondary} />
            <Text style={[styles.quoteBadge, { color: colors.secondary }]}>DAILY INSPIRATION</Text>
          </View>
          <Text style={[styles.quoteText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            "Every emotion deserves attention."
          </Text>
          <Text style={[styles.quoteAuthor, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
            — AI Wellness Guide
          </Text>
        </GlassCard>

        {/* Today's Mood Selector Card */}
        <GlassCard style={styles.sectionCard}>
          <MoodSelector
            onSelectMood={(mood: MoodOption) => setCurrentMood(`${mood.label} ${mood.emoji}`)}
            onSaveMood={(mood: MoodOption) => setCurrentMood(`${mood.label} ${mood.emoji}`)}
          />
        </GlassCard>

        {/* Quick Actions Grid */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Quick Actions
          </Text>
        </View>

        <View style={styles.gridContainer}>
          {quickActions.map((action, index) => {
            const IconComp = action.icon;
            return (
              <TouchableOpacity
                key={index}
                style={styles.gridTileTouch}
                activeOpacity={0.8}
                onPress={() => router.push(action.route as any)}
              >
                <GlassCard style={styles.gridTileCard}>
                  <View style={[styles.tileIconCircle, { backgroundColor: action.color + '18' }]}>
                    <IconComp size={22} color={action.color} />
                  </View>
                  <Text style={[styles.tileTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                    {action.title}
                  </Text>
                </GlassCard>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Mood Summary Card */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Today's Mood Summary
          </Text>
        </View>

        <GlassCard style={styles.summaryCard}>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(99, 102, 241, 0.15)' }]}>
                <Smile size={18} color={colors.primary} />
              </View>
              <Text style={[styles.summaryLabel, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Mood
              </Text>
              <Text style={[styles.summaryVal, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                {currentMood}
              </Text>
            </View>

            <View style={styles.summaryItem}>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
                <Moon size={18} color={colors.secondary} />
              </View>
              <Text style={[styles.summaryLabel, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Sleep
              </Text>
              <Text style={[styles.summaryVal, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                7 hrs
              </Text>
            </View>

            <View style={styles.summaryItem}>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                <ShieldAlert size={18} color={colors.success} />
              </View>
              <Text style={[styles.summaryLabel, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Stress
              </Text>
              <Text style={[styles.summaryVal, { color: colors.success }]}>Low</Text>
            </View>

            <View style={styles.summaryItem}>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Zap size={18} color={colors.warning} />
              </View>
              <Text style={[styles.summaryLabel, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Energy
              </Text>
              <Text style={[styles.summaryVal, { color: colors.warning }]}>High</Text>
            </View>
          </View>
        </GlassCard>

        {/* AI Recommendation Card */}
        <GlassCard style={styles.recommendationCard}>
          <View style={styles.recHeader}>
            <View style={styles.recBadge}>
              <Bot size={14} color="#FFFFFF" />
              <Text style={styles.recBadgeText}>AI Recommendation</Text>
            </View>
            <Text style={styles.recTime}>Today's Suggestion</Text>
          </View>

          <Text style={[styles.recTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Take a 10 minute mindful walk.
          </Text>
          <Text style={[styles.recDesc, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            Walking in fresh air boosts serotonin levels and reduces cortisol buildup after focused work.
          </Text>

          <TouchableOpacity
            style={[
              styles.recActionBtn,
              { backgroundColor: suggestionCompleted ? colors.success : colors.primary },
            ]}
            onPress={() => setSuggestionCompleted(!suggestionCompleted)}
            activeOpacity={0.85}
          >
            <Text style={styles.recActionText}>
              {suggestionCompleted ? '✓ Completed' : 'Start Activity'}
            </Text>
            <ArrowUpRight size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </GlassCard>

        {/* Recent Journals */}
        <View style={styles.sectionHeaderBetween}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Recent Journals
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/journal')}>
            <Text style={[styles.seeAllText, { color: colors.primary }]}>View All</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/(tabs)/journal')}
          style={{ marginBottom: spacing.md }}
        >
          <GlassCard style={styles.journalItemCard}>
            <View style={styles.journalItemHeader}>
              <View style={styles.journalDateBadge}>
                <Text style={styles.journalDateText}>Yesterday</Text>
              </View>
              <Text style={styles.journalMoodEmoji}>😁 Excited</Text>
            </View>
            <Text style={[styles.journalContent, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              Feeling excited about completing the new feature rollout and taking time to relax!
            </Text>
          </GlassCard>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/(tabs)/journal')}
          style={{ marginBottom: spacing.lg }}
        >
          <GlassCard style={styles.journalItemCard}>
            <View style={styles.journalItemHeader}>
              <View style={styles.journalDateBadge}>
                <Text style={styles.journalDateText}>2 days ago</Text>
              </View>
              <Text style={styles.journalMoodEmoji}>😔 Stressed</Text>
            </View>
            <Text style={[styles.journalContent, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              Feeling stressed with back-to-back tasks. Used AI relaxation guide to decompress.
            </Text>
          </GlassCard>
        </TouchableOpacity>

        {/* Emergency Banner */}
        <TouchableOpacity
          style={styles.emergencyBanner}
          activeOpacity={0.85}
          onPress={() => router.push('/sos')}
        >
          <View style={styles.emergencyLeft}>
            <View style={styles.emergencyIconCircle}>
              <ShieldAlert size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.emergencyTitle}>Need immediate help?</Text>
              <Text style={styles.emergencyDesc}>Tap to launch emergency SOS response</Text>
            </View>
          </View>
          <View style={styles.emergencySosBtn}>
            <Text style={styles.emergencySosBtnText}>SOS</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: 50,
    paddingBottom: 12,
  },
  appBarIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(148, 163, 184, 0.12)',
  },
  appTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  titleBrainEmoji: {
    fontSize: 22,
  },
  appTitleText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  appBarRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  notificationDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  avatarBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
  },
  greetingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  greetingSub: {
    fontSize: 14,
    fontWeight: '500',
  },
  greetingName: {
    fontSize: 24,
    fontWeight: '800',
  },
  streakCard: {
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  flameCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF0E6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakNumber: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FF6B00',
  },
  streakLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  quoteCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: 'rgba(139, 92, 246, 0.08)',
  },
  quoteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  quoteBadge: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  quoteText: {
    fontSize: 16,
    fontWeight: '700',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  quoteAuthor: {
    fontSize: 12,
    fontWeight: '500',
  },
  sectionCard: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    marginBottom: spacing.sm,
  },
  sectionHeaderBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '700',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  gridTileTouch: {
    width: (width - 48) / 4 - 6,
    marginBottom: 10,
  },
  gridTileCard: {
    padding: 10,
    alignItems: 'center',
    borderRadius: 16,
  },
  tileIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  tileTitle: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  summaryCard: {
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 2,
  },
  summaryVal: {
    fontSize: 13,
    fontWeight: '700',
  },
  recommendationCard: {
    padding: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: 'rgba(99, 102, 241, 0.08)',
  },
  recHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  recBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  recBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  recTime: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  recTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  recDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: spacing.md,
  },
  recActionBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
  },
  recActionText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  journalItemCard: {
    padding: spacing.md,
  },
  journalItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  journalDateBadge: {
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  journalDateText: {
    fontSize: 11,
    fontWeight: '600',
  },
  journalMoodEmoji: {
    fontSize: 12,
    fontWeight: '700',
  },
  journalContent: {
    fontSize: 13,
    lineHeight: 19,
  },
  emergencyBanner: {
    backgroundColor: colors.danger,
    borderRadius: 20,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
    shadowColor: colors.danger,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  emergencyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  emergencyIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  emergencyDesc: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
  },
  emergencySosBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
  },
  emergencySosBtnText: {
    color: colors.danger,
    fontWeight: '900',
    fontSize: 14,
  },
});

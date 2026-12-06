import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import {
  LineChart as ChartIcon,
  Sparkles,
  TrendingUp,
  Award,
  Moon,
  Zap,
  Activity,
  Flame,
  CheckCircle2,
  Calendar,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: string;
  unlocked: boolean;
}

const ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: '7-Day Streak', desc: 'Logged mood 7 days in a row', icon: '🔥', unlocked: true },
  { id: '2', title: 'AI Explorer', desc: 'Completed 10 AI sessions', icon: '🧠', unlocked: true },
  { id: '3', title: 'Zen Master', desc: 'Practiced 5 relaxation activities', icon: '🧘‍♂️', unlocked: true },
  { id: '4', title: 'Journal Pro', desc: 'Wrote 20 journal entries', icon: '📝', unlocked: false },
];

export default function InsightsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly'>('weekly');

  const weeklyDays = [
    { day: 'Mon', height: 60, mood: '😊', score: 8 },
    { day: 'Tue', height: 80, mood: '😁', score: 9 },
    { day: 'Wed', height: 45, mood: '😔', score: 5 },
    { day: 'Thu', height: 90, mood: '😁', score: 10 },
    { day: 'Fri', height: 75, mood: '😊', score: 8 },
    { day: 'Sat', height: 85, mood: '😁', score: 9 },
    { day: 'Sun', height: 70, mood: '😊', score: 8 },
  ];

  const sleepBars = [
    { day: 'Mon', val: '6.5h', pct: 65 },
    { day: 'Tue', val: '7.0h', pct: 70 },
    { day: 'Wed', val: '8.0h', pct: 85 },
    { day: 'Thu', val: '6.0h', pct: 60 },
    { day: 'Fri', val: '7.5h', pct: 75 },
    { day: 'Sat', val: '8.5h', pct: 90 },
    { day: 'Sun', val: '7.0h', pct: 70 },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Analytics & Insights 📊
        </Text>
        <Text style={[styles.headerSub, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          AI-driven health trends, patterns & predictions
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Toggle Bar: Weekly / Monthly */}
        <View
          style={[
            styles.tabBar,
            { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(241, 245, 249, 0.8)' },
          ]}
        >
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'weekly' && styles.activeTabBtn]}
            onPress={() => setActiveTab('weekly')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabBtnText, activeTab === 'weekly' && styles.activeTabText]}>
              Weekly View
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'monthly' && styles.activeTabBtn]}
            onPress={() => setActiveTab('monthly')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabBtnText, activeTab === 'monthly' && styles.activeTabText]}>
              Monthly View
            </Text>
          </TouchableOpacity>
        </View>

        {/* AI Predictive Insight Banner */}
        <GlassCard style={styles.predictionCard}>
          <View style={styles.predictionHeader}>
            <View style={styles.sparkleIconCircle}>
              <Sparkles size={20} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.predictionTitle}>AI Mood Prediction</Text>
              <Text style={styles.predictionSub}>Based on 30-day pattern recognition</Text>
            </View>
          </View>
          <Text style={[styles.predictionBody, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            "Your peak emotional wellness occurs after 7.5+ hours of sleep. Mood is predicted to improve by 18% this weekend."
          </Text>
        </GlassCard>

        {/* Mood Trend Visual Chart */}
        <View style={styles.sectionHeader}>
          <TrendingUp size={18} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            {activeTab === 'weekly' ? 'Weekly Mood Trend' : 'Monthly Mood Trend'}
          </Text>
        </View>

        <GlassCard style={styles.chartCard}>
          <View style={styles.chartBarsContainer}>
            {weeklyDays.map((item, index) => (
              <View key={index} style={styles.chartColumn}>
                <Text style={styles.columnEmoji}>{item.mood}</Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${item.height}%`,
                        backgroundColor: item.score > 7 ? colors.success : colors.primary,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.columnDay, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  {item.day}
                </Text>
              </View>
            ))}
          </View>
        </GlassCard>

        {/* Sleep & Stress Trends Grid */}
        <View style={styles.sectionHeader}>
          <Activity size={18} color={colors.secondary} />
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Health Metric Correlation
          </Text>
        </View>

        <View style={styles.metricsGrid}>
          {/* Sleep Trend */}
          <GlassCard style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <Moon size={18} color={colors.secondary} />
              <Text style={[styles.metricTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Sleep Trend
              </Text>
            </View>

            <View style={styles.sleepBarsRow}>
              {sleepBars.slice(0, 5).map((bar, idx) => (
                <View key={idx} style={styles.miniBarCol}>
                  <View style={styles.miniBarTrack}>
                    <View style={[styles.miniBarFill, { height: `${bar.pct}%`, backgroundColor: colors.secondary }]} />
                  </View>
                  <Text style={[styles.miniDay, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                    {bar.day}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={[styles.metricStatText, { color: colors.secondary }]}>Avg 7.2 hrs/night</Text>
          </GlassCard>

          {/* Stress Trend */}
          <GlassCard style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <Zap size={18} color={colors.success} />
              <Text style={[styles.metricTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Stress Trend
              </Text>
            </View>

            <View style={styles.stressGaugeBox}>
              <View style={styles.gaugeRing}>
                <Text style={styles.gaugeVal}>Low</Text>
              </View>
            </View>

            <Text style={[styles.metricStatText, { color: colors.success }]}>24% lower than last week</Text>
          </GlassCard>
        </View>

        {/* Achievements Grid */}
        <View style={styles.sectionHeader}>
          <Award size={18} color={colors.warning} />
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Wellness Badges & Achievements
          </Text>
        </View>

        <View style={styles.achievementsGrid}>
          {ACHIEVEMENTS.map((item) => (
            <GlassCard key={item.id} style={styles.achievementCard}>
              <Text style={styles.achievementIcon}>{item.icon}</Text>
              <Text style={[styles.achievementTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                {item.title}
              </Text>
              <Text
                style={[
                  styles.achievementDesc,
                  { color: isDark ? colors.darkTextSecondary : colors.textSecondary },
                ]}
              >
                {item.desc}
              </Text>
              <View
                style={[
                  styles.unlockedPill,
                  { backgroundColor: item.unlocked ? 'rgba(16, 185, 129, 0.12)' : 'rgba(148, 163, 184, 0.12)' },
                ]}
              >
                <Text
                  style={[
                    styles.unlockedText,
                    { color: item.unlocked ? colors.success : isDark ? colors.darkTextTertiary : colors.textTertiary },
                  ]}
                >
                  {item.unlocked ? '✓ Unlocked' : 'Locked'}
                </Text>
              </View>
            </GlassCard>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: 55,
    paddingBottom: spacing.sm,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSub: {
    fontSize: 14,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
  },
  tabBar: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    marginVertical: spacing.md,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  activeTabBtn: {
    backgroundColor: colors.primary,
  },
  tabBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textTertiary,
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  predictionCard: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: 'rgba(99, 102, 241, 0.08)',
  },
  predictionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  sparkleIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  predictionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  predictionSub: {
    fontSize: 11,
    color: colors.primaryLight,
  },
  predictionBody: {
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  chartCard: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  chartBarsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    paddingTop: 10,
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
  },
  columnEmoji: {
    fontSize: 16,
    marginBottom: 6,
  },
  barTrack: {
    width: 14,
    height: 100,
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
    borderRadius: 7,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 7,
  },
  columnDay: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 8,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: spacing.lg,
  },
  metricCard: {
    flex: 1,
    padding: spacing.md,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  metricTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  sleepBarsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: 65,
    alignItems: 'flex-end',
  },
  miniBarCol: {
    alignItems: 'center',
  },
  miniBarTrack: {
    width: 8,
    height: 45,
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
    borderRadius: 4,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  miniBarFill: {
    width: '100%',
    borderRadius: 4,
  },
  miniDay: {
    fontSize: 9,
    marginTop: 4,
  },
  metricStatText: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 8,
  },
  stressGaugeBox: {
    height: 65,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gaugeRing: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gaugeVal: {
    color: colors.success,
    fontWeight: '800',
    fontSize: 12,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementCard: {
    width: (width - 48) / 2 - 6,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: 12,
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: 6,
  },
  achievementTitle: {
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: 10,
    textAlign: 'center',
    marginBottom: 8,
  },
  unlockedPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  unlockedText: {
    fontSize: 10,
    fontWeight: '700',
  },
});

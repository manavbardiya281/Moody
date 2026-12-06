import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import { ArrowRight, Sparkles, BookOpen, Users, Check } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  emoji: string;
  badge: string;
  gradient: string[];
  icon: React.ComponentType<{ size?: number; color?: string }>;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Track Your Mood',
    description: 'Record your emotions every day to build self-awareness and track long-term mental health patterns.',
    emoji: '📝',
    badge: 'Daily Journaling',
    gradient: ['#6366F1', '#8B5CF6'],
    icon: BookOpen,
  },
  {
    id: '2',
    title: 'AI Mood Analysis',
    description: 'Receive personalised wellness insights, recommendations, and pattern detection powered by advanced AI.',
    emoji: '🧠✨',
    badge: 'Smart Insights',
    gradient: ['#8B5CF6', '#EC4899'],
    icon: Sparkles,
  },
  {
    id: '3',
    title: 'Family Support',
    description: 'Keep trusted loved ones informed and stay connected during difficult times with safety check-ins.',
    emoji: '🤝❤️',
    badge: 'Safety Network',
    gradient: ['#10B981', '#3B82F6'],
    icon: Users,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    if (slideIndex !== currentIndex) {
      setCurrentIndex(slideIndex);
    }
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      router.replace('/(auth)/login' as any);
    }
  };

  const handleSkip = () => {
    router.replace('/(auth)/login' as any);
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      {/* Top Header Row with Skip Button */}
      <View style={styles.headerRow}>
        <View style={styles.appNameContainer}>
          <Text style={styles.appLogoEmoji}>🧠</Text>
          <Text style={[styles.appNameText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            MoodSync AI
          </Text>
        </View>

        {currentIndex < SLIDES.length - 1 && (
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip} activeOpacity={0.7}>
            <Text style={[styles.skipText, { color: isDark ? colors.darkTextTertiary : colors.textSecondary }]}>
              Skip
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Main Slide Carousel */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => {
          const IconComponent = item.icon;
          return (
            <View style={styles.slideItem}>
              {/* Illustration Hero Box */}
              <View style={styles.illustrationCardContainer}>
                <View style={[styles.heroBlob, { backgroundColor: item.gradient[0] + '20' }]} />
                <View style={[styles.illustrationCircle, { backgroundColor: isDark ? colors.darkSurface : '#FFFFFF' }]}>
                  <Text style={styles.heroEmoji}>{item.emoji}</Text>
                  <View style={[styles.iconBadge, { backgroundColor: item.gradient[0] }]}>
                    <IconComponent size={20} color="#FFFFFF" />
                  </View>
                </View>
              </View>

              {/* Text Information Glass Card */}
              <GlassCard style={styles.textGlassCard}>
                <View style={[styles.categoryBadge, { backgroundColor: item.gradient[0] + '18' }]}>
                  <Text style={[styles.categoryBadgeText, { color: item.gradient[0] }]}>{item.badge}</Text>
                </View>
                <Text style={[styles.slideTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                  {item.title}
                </Text>
                <Text
                  style={[styles.slideDescription, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}
                >
                  {item.description}
                </Text>
              </GlassCard>
            </View>
          );
        }}
      />

      {/* Bottom Control Bar */}
      <View style={styles.footer}>
        {/* Pagination Indicators */}
        <View style={styles.paginationRow}>
          {SLIDES.map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <View
                key={index}
                style={[
                  styles.dot,
                  isActive
                    ? [styles.activeDot, { backgroundColor: colors.primary }]
                    : [styles.inactiveDot, { backgroundColor: isDark ? '#334155' : '#CBD5E1' }],
                ]}
              />
            );
          })}
        </View>

        {/* Primary CTA Action Button */}
        <TouchableOpacity
          style={[styles.primaryActionBtn, { backgroundColor: colors.primary }]}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryActionText}>
            {currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          {currentIndex === SLIDES.length - 1 ? (
            <Check size={20} color="#FFFFFF" />
          ) : (
            <ArrowRight size={20} color="#FFFFFF" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  appNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  appLogoEmoji: {
    fontSize: 24,
  },
  appNameText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  skipButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(148, 163, 184, 0.12)',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  slideItem: {
    width,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  illustrationCardContainer: {
    width: width - 60,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  heroBlob: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
  },
  illustrationCircle: {
    width: 170,
    height: 170,
    borderRadius: 85,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  heroEmoji: {
    fontSize: 70,
  },
  iconBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  textGlassCard: {
    width: width - 48,
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  categoryBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: spacing.md,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  slideTitle: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  slideDescription: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 40,
    paddingTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paginationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    width: 28,
  },
  inactiveDot: {
    width: 8,
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

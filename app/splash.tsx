import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Text, Animated, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');
const SPLASH_DURATION = 2800; // 2.8 seconds

export default function SplashScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Animation values
  const scale = useRef(new Animated.Value(0.4)).current;
  const brainGlow = useRef(new Animated.Value(0.3)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(25)).current;
  const tag1Opacity = useRef(new Animated.Value(0)).current;
  const tag2Opacity = useRef(new Animated.Value(0)).current;
  const tag3Opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequence animations
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(brainGlow, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(titleTranslateY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      Animated.stagger(250, [
        Animated.timing(tag1Opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(tag2Opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(tag3Opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]),
    ]).start();

    // Pulse animation for brain glow
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(brainGlow, { toValue: 0.5, duration: 800, useNativeDriver: true }),
        Animated.timing(brainGlow, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    pulse.start();

    // Route after SPLASH_DURATION
    const timer = setTimeout(() => {
      router.replace('/(auth)/onboarding' as any);
    }, SPLASH_DURATION);

    return () => {
      clearTimeout(timer);
      pulse.stop();
    };
  }, [router, scale, brainGlow, titleOpacity, titleTranslateY, tag1Opacity, tag2Opacity, tag3Opacity]);

  return (
    <LinearGradient
      colors={isDark ? ['#1E1B4B', '#0F172A', '#0F172A'] : ['#8B5CF6', '#6366F1', '#F8FAFC']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Glow halo behind brain */}
        <Animated.View style={[styles.glowRing, { opacity: brainGlow, transform: [{ scale }] }]} />

        {/* Animated Brain Logo */}
        <Animated.View style={[styles.brainWrapper, { transform: [{ scale }] }]}>
          <View style={styles.brainGlassCircle}>
            <Text style={styles.brainEmoji}>🧠</Text>
          </View>
        </Animated.View>

        {/* Scaled App Title */}
        <Animated.View
          style={[
            styles.titleContainer,
            {
              opacity: titleOpacity,
              transform: [{ translateY: titleTranslateY }],
            },
          ]}
        >
          <Text style={styles.appName}>MoodSync AI</Text>
        </Animated.View>

        {/* Animated Tagline */}
        <View style={styles.taglineRow}>
          <Animated.Text style={[styles.taglineText, { opacity: tag1Opacity, color: '#A5B4FC' }]}>
            Understand
          </Animated.Text>
          <Animated.Text style={[styles.bullet, { opacity: tag2Opacity }]}>•</Animated.Text>
          <Animated.Text style={[styles.taglineText, { opacity: tag2Opacity, color: '#C084FC' }]}>
            Heal
          </Animated.Text>
          <Animated.Text style={[styles.bullet, { opacity: tag3Opacity }]}>•</Animated.Text>
          <Animated.Text style={[styles.taglineText, { opacity: tag3Opacity, color: '#34D399' }]}>
            Grow
          </Animated.Text>
        </View>
      </View>

      {/* Loading animation indicator */}
      <View style={styles.loadingContainer}>
        <View style={styles.loadingPulseBar}>
          <Animated.View style={[styles.loadingPulseInner, { opacity: brainGlow }]} />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(139, 92, 246, 0.4)',
    shadowColor: '#8B5CF6',
    shadowRadius: 40,
    shadowOpacity: 0.8,
  },
  brainWrapper: {
    marginBottom: spacing.xl,
  },
  brainGlassCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  brainEmoji: {
    fontSize: 54,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  appName: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: spacing.xs,
  },
  taglineText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bullet: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
  },
  loadingContainer: {
    alignItems: 'center',
    width: width * 0.4,
  },
  loadingPulseBar: {
    height: 4,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingPulseInner: {
    height: '100%',
    width: '100%',
    backgroundColor: '#818CF8',
    borderRadius: 2,
  },
});

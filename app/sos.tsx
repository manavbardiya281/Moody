import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import {
  ArrowLeft,
  ShieldAlert,
  Phone,
  MapPin,
  MessageSquare,
  Ambulance,
  Hospital,
  CheckCircle,
} from 'lucide-react-native';
import { sosService } from '@/src/services/sos.service';

export default function SOSScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [holding, setHolding] = useState(false);
  const [activated, setActivated] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  // Pulse effect when screen opens
  React.useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 0.8, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  const handlePressIn = () => {
    setHolding(true);
    Animated.timing(scaleAnim, {
      toValue: 0.9,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Trigger activation after holding
    setTimeout(async () => {
      setHolding(false);
      setActivated(true);
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();

      try {
        await sosService.triggerSos(37.7749, -122.4194);
      } catch (e) {
        console.warn('Failed to dispatch SOS trigger to backend API', e);
      }
    }, 1500);
  };

  const handlePressOut = () => {
    setHolding(false);
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleAction = async (actionName: string) => {
    Alert.alert('Emergency Action Triggered', `${actionName} initiated successfully.`);
    if (actionName.includes('Location') || actionName.includes('Emergency')) {
      try {
        await sosService.triggerSos();
      } catch (e) {
        console.warn('SOS action trigger failed', e);
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft size={22} color={isDark ? colors.darkTextPrimary : colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Emergency SOS 🚨
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Subtitle */}
        <Text style={[styles.subtitle, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          Hold the SOS button below for immediate emergency alert dispatch to your guardians and healthcare services.
        </Text>

        {/* Large SOS Pulse Center Area */}
        <View style={styles.sosCenterArea}>
          <Animated.View style={[styles.pulseCircle, { opacity: pulseAnim }]} />

          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              style={[
                styles.sosMainBtn,
                activated && { backgroundColor: colors.success },
              ]}
              activeOpacity={0.9}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <ShieldAlert size={48} color="#FFFFFF" />
              <Text style={styles.sosMainBtnText}>
                {activated ? 'ALERT SENT ✓' : holding ? 'HOLDING...' : 'HOLD 3 SEC'}
              </Text>
              <Text style={styles.sosMainBtnSub}>
                {activated ? 'Guardians Notified' : 'Press & Hold for Emergency'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {activated && (
          <GlassCard style={styles.alertSuccessCard}>
            <CheckCircle size={24} color={colors.success} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.alertSuccessTitle, { color: colors.success }]}>
                Emergency Alert Broadcasted!
              </Text>
              <Text style={[styles.alertSuccessBody, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                Live location link dispatched to Guardian + 1 Emergency Contact.
              </Text>
            </View>
          </GlassCard>
        )}

        {/* Quick Emergency Action Tiles */}
        <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Immediate Actions
        </Text>

        <View style={styles.actionsGrid}>
          {/* Call Guardian */}
          <TouchableOpacity
            style={styles.actionTileTouch}
            activeOpacity={0.8}
            onPress={() => handleAction('Call Guardian')}
          >
            <GlassCard style={styles.actionTile}>
              <View style={[styles.actionIconBox, { backgroundColor: 'rgba(99, 102, 241, 0.15)' }]}>
                <Phone size={24} color={colors.primary} />
              </View>
              <Text style={[styles.actionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Call Guardian
              </Text>
              <Text style={[styles.actionSub, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Mother (+1 555-999-8888)
              </Text>
            </GlassCard>
          </TouchableOpacity>

          {/* Send Live Location */}
          <TouchableOpacity
            style={styles.actionTileTouch}
            activeOpacity={0.8}
            onPress={() => handleAction('Send Live Location')}
          >
            <GlassCard style={styles.actionTile}>
              <View style={[styles.actionIconBox, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                <MapPin size={24} color={colors.success} />
              </View>
              <Text style={[styles.actionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Live Location
              </Text>
              <Text style={[styles.actionSub, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Share GPS coordinates
              </Text>
            </GlassCard>
          </TouchableOpacity>

          {/* Emergency SMS */}
          <TouchableOpacity
            style={styles.actionTileTouch}
            activeOpacity={0.8}
            onPress={() => handleAction('Emergency SMS')}
          >
            <GlassCard style={styles.actionTile}>
              <View style={[styles.actionIconBox, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
                <MessageSquare size={24} color={colors.secondary} />
              </View>
              <Text style={[styles.actionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Emergency SMS
              </Text>
              <Text style={[styles.actionSub, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Auto-text contacts
              </Text>
            </GlassCard>
          </TouchableOpacity>

          {/* Call Ambulance */}
          <TouchableOpacity
            style={styles.actionTileTouch}
            activeOpacity={0.8}
            onPress={() => handleAction('Call Ambulance')}
          >
            <GlassCard style={styles.actionTile}>
              <View style={[styles.actionIconBox, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
                <Ambulance size={24} color={colors.danger} />
              </View>
              <Text style={[styles.actionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Call 911
              </Text>
              <Text style={[styles.actionSub, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                Emergency helpline
              </Text>
            </GlassCard>
          </TouchableOpacity>
        </View>

        {/* Nearby Hospitals Tile */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleAction('Find Nearby Hospitals')}
          style={{ marginTop: spacing.xs }}
        >
          <GlassCard style={styles.hospitalTile}>
            <View style={styles.hospitalLeft}>
              <View style={[styles.actionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Hospital size={24} color={colors.warning} />
              </View>
              <View>
                <Text style={[styles.hospitalTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                  Find Nearby Hospitals
                </Text>
                <Text style={[styles.hospitalSub, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  View 3 emergency care centers within 2 miles
                </Text>
              </View>
            </View>
          </GlassCard>
        </TouchableOpacity>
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
    paddingBottom: spacing.xs,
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
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: spacing.lg,
  },
  sosCenterArea: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xl,
    height: 220,
  },
  pulseCircle: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: 'rgba(239, 68, 68, 0.3)',
  },
  sosMainBtn: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.danger,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  sosMainBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 8,
    letterSpacing: 0.5,
  },
  sosMainBtnSub: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 10,
    marginTop: 2,
  },
  alertSuccessCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: spacing.md,
    marginBottom: spacing.lg,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },
  alertSuccessTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  alertSuccessBody: {
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionTileTouch: {
    width: '48%',
  },
  actionTile: {
    padding: spacing.md,
    alignItems: 'center',
  },
  actionIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  actionSub: {
    fontSize: 11,
    textAlign: 'center',
  },
  hospitalTile: {
    padding: spacing.md,
  },
  hospitalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hospitalTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 2,
  },
  hospitalSub: {
    fontSize: 12,
  },
});

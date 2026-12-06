import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import {
  ArrowLeft,
  Moon,
  Bell,
  Globe,
  Shield,
  Lock,
  Database,
  Download,
  Trash2,
  ChevronRight,
  Sun,
} from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [darkMode, setDarkMode] = useState(isDark);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [dailyReminders, setDailyReminders] = useState(true);
  const [biometrics, setBiometrics] = useState(true);
  const [cloudBackup, setCloudBackup] = useState(true);

  const handleExportData = () => {
    // Interactive feedback
    Alert.alert('Data Export', 'Your mental wellness journal & analytics package has been exported to JSON.');
  };

  const handleDeleteAccount = () => {
    Alert.alert('Delete Account', 'Are you sure you want to permanently delete your account data?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => router.replace('/(auth)/login' as any) },
    ]);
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
          App Settings ⚙️
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Section: Appearance */}
        <Text style={[styles.sectionHeading, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          APPEARANCE
        </Text>
        <GlassCard style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              {darkMode ? <Moon size={18} color={colors.secondary} /> : <Sun size={18} color={colors.warning} />}
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Dark Mode
              </Text>
            </View>
            <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ false: '#CBD5E1', true: colors.secondary }} />
          </View>
        </GlassCard>

        {/* Section: Notifications */}
        <Text style={[styles.sectionHeading, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          NOTIFICATIONS & REMINDERS
        </Text>
        <GlassCard style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Bell size={18} color={colors.primary} />
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Push Notifications
              </Text>
            </View>
            <Switch value={pushNotifs} onValueChange={setPushNotifs} trackColor={{ false: '#CBD5E1', true: colors.primary }} />
          </View>

          <View style={[styles.divider, { backgroundColor: isDark ? colors.darkBorder : colors.borderLight }]} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Bell size={18} color={colors.primaryLight} />
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Daily Journal Prompt
              </Text>
            </View>
            <Switch value={dailyReminders} onValueChange={setDailyReminders} trackColor={{ false: '#CBD5E1', true: colors.primary }} />
          </View>
        </GlassCard>

        {/* Section: Language & Region */}
        <Text style={[styles.sectionHeading, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          LANGUAGE & REGION
        </Text>
        <GlassCard style={styles.card}>
          <TouchableOpacity style={styles.row} activeOpacity={0.7}>
            <View style={styles.rowLeft}>
              <Globe size={18} color="#3B82F6" />
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                App Language
              </Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={[styles.rowValue, { color: colors.primary }]}>English (US)</Text>
              <ChevronRight size={16} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
            </View>
          </TouchableOpacity>
        </GlassCard>

        {/* Section: Privacy & Security */}
        <Text style={[styles.sectionHeading, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          PRIVACY & SECURITY
        </Text>
        <GlassCard style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Lock size={18} color={colors.success} />
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Face ID / Biometric Lock
              </Text>
            </View>
            <Switch value={biometrics} onValueChange={setBiometrics} trackColor={{ false: '#CBD5E1', true: colors.success }} />
          </View>

          <View style={[styles.divider, { backgroundColor: isDark ? colors.darkBorder : colors.borderLight }]} />

          <TouchableOpacity style={styles.row} activeOpacity={0.7}>
            <View style={styles.rowLeft}>
              <Shield size={18} color={colors.primary} />
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Privacy Controls & Encryption
              </Text>
            </View>
            <ChevronRight size={16} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
          </TouchableOpacity>
        </GlassCard>

        {/* Section: Backup & Data Export */}
        <Text style={[styles.sectionHeading, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          DATA MANAGEMENT
        </Text>
        <GlassCard style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Database size={18} color={colors.secondary} />
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Cloud Encrypted Backup
              </Text>
            </View>
            <Switch value={cloudBackup} onValueChange={setCloudBackup} trackColor={{ false: '#CBD5E1', true: colors.secondary }} />
          </View>

          <View style={[styles.divider, { backgroundColor: isDark ? colors.darkBorder : colors.borderLight }]} />

          <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={handleExportData}>
            <View style={styles.rowLeft}>
              <Download size={18} color={colors.primary} />
              <Text style={[styles.rowTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Export My Data (.json)
              </Text>
            </View>
            <ChevronRight size={16} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
          </TouchableOpacity>
        </GlassCard>

        {/* Section: Danger Zone */}
        <Text style={[styles.sectionHeading, { color: colors.danger }]}>DANGER ZONE</Text>
        <GlassCard style={[styles.card, { borderColor: colors.danger + '40' }]}>
          <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={handleDeleteAccount}>
            <View style={styles.rowLeft}>
              <Trash2 size={18} color={colors.danger} />
              <Text style={[styles.rowTitle, { color: colors.danger }]}>Delete My Account</Text>
            </View>
            <ChevronRight size={16} color={colors.danger} />
          </TouchableOpacity>
        </GlassCard>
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
  sectionHeading: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },
  card: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  rowValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    width: '100%',
  },
});

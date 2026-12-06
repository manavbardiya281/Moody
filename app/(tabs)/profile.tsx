import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import {
  User,
  Camera,
  Mail,
  Phone,
  Calendar,
  Shield,
  Bell,
  Globe,
  Download,
  Lock,
  HelpCircle,
  MessageSquare,
  Info,
  LogOut,
  ChevronRight,
  Heart,
  Users,
  Flame,
  BookOpen,
  Bot,
  Award,
  Moon,
  Sun,
} from 'lucide-react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [darkMode, setDarkMode] = useState(isDark);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const stats = [
    { label: 'Journals', val: '42', icon: BookOpen, color: colors.primary },
    { label: 'Streak', val: '15 Days', icon: Flame, color: '#FF6B00' },
    { label: 'AI Chats', val: '28', icon: Bot, color: colors.secondary },
    { label: 'Badges', val: '8', icon: Award, color: colors.success },
  ];

  const handleLogout = () => {
    router.replace('/(auth)/login' as any);
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      {/* Top App Bar Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Profile 👤
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Large Avatar Header Card */}
        <GlassCard style={styles.avatarCard}>
          <View style={styles.avatarWrapper}>
            <View style={[styles.avatarCircle, { backgroundColor: colors.primary }]}>
              <Text style={styles.avatarText}>M</Text>
            </View>
            <TouchableOpacity style={styles.cameraBadge} activeOpacity={0.8}>
              <Camera size={14} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={[styles.profileName, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Manav Sharma
          </Text>
          <Text style={[styles.profileEmail, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            manav@example.com
          </Text>

          {/* Basic Info Badges Row */}
          <View style={styles.infoBadgesRow}>
            <View style={styles.infoBadge}>
              <Calendar size={12} color={colors.primary} />
              <Text style={styles.infoBadgeText}>24 Yrs</Text>
            </View>
            <View style={styles.infoBadge}>
              <User size={12} color={colors.secondary} />
              <Text style={styles.infoBadgeText}>Male</Text>
            </View>
            <View style={styles.infoBadge}>
              <Phone size={12} color={colors.success} />
              <Text style={styles.infoBadgeText}>+1 (555) 000-0000</Text>
            </View>
          </View>
        </GlassCard>

        {/* Statistics Row */}
        <View style={styles.statsGrid}>
          {stats.map((item, index) => {
            const IconComp = item.icon;
            return (
              <GlassCard key={index} style={styles.statTile}>
                <IconComp size={18} color={item.color} style={{ marginBottom: 4 }} />
                <Text style={[styles.statVal, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                  {item.val}
                </Text>
                <Text style={[styles.statLabel, { color: isDark ? colors.darkTextTertiary : colors.textTertiary }]}>
                  {item.label}
                </Text>
              </GlassCard>
            );
          })}
        </View>

        {/* Emergency Guardian Contacts */}
        <View style={styles.sectionHeader}>
          <Users size={18} color={colors.danger} />
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Guardian & Emergency Contacts
          </Text>
        </View>

        <GlassCard style={styles.sectionCard}>
          <TouchableOpacity style={styles.settingRow} activeOpacity={0.7} onPress={() => router.push('/sos')}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(239, 68, 68, 0.12)' }]}>
                <Phone size={18} color={colors.danger} />
              </View>
              <View>
                <Text style={[styles.settingTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                  Emergency Contact
                </Text>
                <Text style={[styles.settingSub, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  +1 (555) 999-8888 (Mother)
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
          </TouchableOpacity>

          <View style={[styles.rowDivider, { backgroundColor: isDark ? colors.darkBorder : colors.borderLight }]} />

          <TouchableOpacity style={styles.settingRow} activeOpacity={0.7} onPress={() => router.push('/sos')}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(139, 92, 246, 0.12)' }]}>
                <Mail size={18} color={colors.secondary} />
              </View>
              <View>
                <Text style={[styles.settingTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                  Guardian Email
                </Text>
                <Text style={[styles.settingSub, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  guardian@example.com
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
          </TouchableOpacity>
        </GlassCard>

        {/* Settings Shortcuts */}
        <View style={styles.sectionHeader}>
          <Shield size={18} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Preferences & Settings
          </Text>
        </View>

        <GlassCard style={styles.sectionCard}>
          {/* Notifications Toggle */}
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(99, 102, 241, 0.12)' }]}>
                <Bell size={18} color={colors.primary} />
              </View>
              <Text style={[styles.settingTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Notifications
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#CBD5E1', true: colors.primary }}
            />
          </View>

          <View style={[styles.rowDivider, { backgroundColor: isDark ? colors.darkBorder : colors.borderLight }]} />

          {/* Dark Mode Toggle */}
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(139, 92, 246, 0.12)' }]}>
                {darkMode ? <Moon size={18} color={colors.secondary} /> : <Sun size={18} color={colors.warning} />}
              </View>
              <Text style={[styles.settingTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Dark Mode
              </Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#CBD5E1', true: colors.secondary }}
            />
          </View>

          <View style={[styles.rowDivider, { backgroundColor: isDark ? colors.darkBorder : colors.borderLight }]} />

          {/* Full Settings Screen Shortcut */}
          <TouchableOpacity
            style={styles.settingRow}
            activeOpacity={0.7}
            onPress={() => router.push('/settings')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(16, 185, 129, 0.12)' }]}>
                <Shield size={18} color={colors.success} />
              </View>
              <Text style={[styles.settingTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Advanced Settings & Privacy
              </Text>
            </View>
            <ChevronRight size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
          </TouchableOpacity>
        </GlassCard>

        {/* Support & Logout */}
        <View style={styles.sectionHeader}>
          <HelpCircle size={18} color={colors.textTertiary} />
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Support & Account
          </Text>
        </View>

        <GlassCard style={styles.sectionCard}>
          <TouchableOpacity style={styles.settingRow} activeOpacity={0.7} onPress={() => router.push('/settings')}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.12)' }]}>
                <HelpCircle size={18} color="#3B82F6" />
              </View>
              <Text style={[styles.settingTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Help Center
              </Text>
            </View>
            <ChevronRight size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
          </TouchableOpacity>

          <View style={[styles.rowDivider, { backgroundColor: isDark ? colors.darkBorder : colors.borderLight }]} />

          <TouchableOpacity style={styles.settingRow} activeOpacity={0.7} onPress={handleLogout}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(239, 68, 68, 0.12)' }]}>
                <LogOut size={18} color={colors.danger} />
              </View>
              <Text style={[styles.settingTitle, { color: colors.danger }]}>Log Out</Text>
            </View>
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
    paddingHorizontal: spacing.lg,
    paddingTop: 55,
    paddingBottom: spacing.xs,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
  },
  avatarCard: {
    alignItems: 'center',
    padding: spacing.xl,
    marginVertical: spacing.md,
  },
  avatarWrapper: {
    marginBottom: spacing.sm,
  },
  avatarCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 13,
    marginBottom: spacing.md,
  },
  infoBadgesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  infoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  infoBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  statTile: {
    flex: 1,
    marginHorizontal: 3,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.xs,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  sectionCard: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  settingSub: {
    fontSize: 11,
  },
  rowDivider: {
    height: 1,
    width: '100%',
  },
});

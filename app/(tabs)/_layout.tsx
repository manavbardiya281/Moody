import React from 'react';
import { Tabs, useRouter } from 'expo-router';
import { Platform, View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Home, BookOpen, Bot, LineChart, User, Plus } from 'lucide-react-native';

export default function TabLayout() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: isDark ? colors.darkTextTertiary : colors.textTertiary,
          tabBarStyle: {
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.92)',
            borderTopColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)',
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 88 : 68,
            paddingBottom: Platform.OS === 'ios' ? 28 : 10,
            paddingTop: 8,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 2,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={focused ? styles.activeIconPill : null}>
                <Home size={size || 22} color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="journal"
          options={{
            title: 'Journal',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={focused ? styles.activeIconPill : null}>
                <BookOpen size={size || 22} color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="ai"
          options={{
            title: 'AI Assistant',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={focused ? styles.activeIconPill : null}>
                <Bot size={size || 22} color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="insights"
          options={{
            title: 'Insights',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={focused ? styles.activeIconPill : null}>
                <LineChart size={size || 22} color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={focused ? styles.activeIconPill : null}>
                <User size={size || 22} color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="explore" options={{ href: null }} />
      </Tabs>

      {/* Floating Center Action Button (FAB) for Quick Journal */}
      <TouchableOpacity
        style={[styles.fabButton, { backgroundColor: colors.primary }]}
        activeOpacity={0.85}
        onPress={() => router.push('/(tabs)/journal')}
      >
        <Plus size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  activeIconPill: {
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 14,
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
  },
  fabButton: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 44 : 26,
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
});

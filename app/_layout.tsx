import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider } from '@/src/context/AuthContext';
import { MoodProvider } from '@/src/context/MoodContext';
import { JournalProvider } from '@/src/context/JournalContext';
import { ThemeProviderCustom } from '@/src/context/ThemeContext';

export const unstable_settings = {
  anchor: 'splash',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <AuthProvider>
      <MoodProvider>
        <JournalProvider>
          <ThemeProviderCustom>
            <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="splash" options={{ animation: 'fade' }} />
                <Stack.Screen name="(auth)" options={{ animation: 'slide_from_right' }} />
                <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
                <Stack.Screen name="notification" options={{ animation: 'slide_from_right' }} />
                <Stack.Screen name="settings" options={{ animation: 'slide_from_right' }} />
                <Stack.Screen name="sos" options={{ animation: 'slide_from_bottom', presentation: 'modal' }} />
                <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
              </Stack>
              <StatusBar style={isDark ? 'light' : 'dark'} />
            </ThemeProvider>
          </ThemeProviderCustom>
        </JournalProvider>
      </MoodProvider>
    </AuthProvider>
  );
}

import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings } from '../types';

const SETTINGS_STORAGE_KEY = '@moodsync_app_settings';

export const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  pushNotifications: true,
  dailyReminderTime: '20:00',
  biometricLock: true,
  cloudBackup: true,
  language: 'English (US)',
};

export const settingsStorage = {
  async getSettings(): Promise<AppSettings> {
    try {
      const data = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
      return data ? JSON.parse(data) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  },
};

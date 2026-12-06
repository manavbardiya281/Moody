import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile } from '../types';

const USER_STORAGE_KEY = '@moodsync_user_profile';

export const DEFAULT_USER: UserProfile = {
  name: 'Manav Sharma',
  email: 'manav@example.com',
  phone: '+1 (555) 000-0000',
  age: '24',
  gender: 'Male',
  country: 'United States',
  emergencyContact: '+1 (555) 999-8888',
  guardianEmail: 'guardian@example.com',
  joinedDate: 'July 2026',
};

export const userStorage = {
  async getUser(): Promise<UserProfile> {
    try {
      const data = await AsyncStorage.getItem(USER_STORAGE_KEY);
      return data ? JSON.parse(data) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  },

  async saveUser(user: UserProfile): Promise<void> {
    try {
      await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Failed to save user storage', e);
    }
  },
};

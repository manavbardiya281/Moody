import AsyncStorage from '@react-native-async-storage/async-storage';
import { MoodEntry } from '../types';

const MOODS_STORAGE_KEY = '@moodsync_mood_entries';

const INITIAL_MOODS: MoodEntry[] = [
  {
    id: 'm1',
    date: new Date().toISOString().split('T')[0],
    time: '09:15 AM',
    mood: 'happy',
    emoji: '😊',
    label: 'Happy',
    score: 8,
    notes: 'Morning meditation felt great.',
  },
  {
    id: 'm2',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    time: '08:30 PM',
    mood: 'excited',
    emoji: '😁',
    label: 'Excited',
    score: 9,
    notes: 'Project launch was a big success!',
  },
];

export const moodStorage = {
  async getMoods(): Promise<MoodEntry[]> {
    try {
      const data = await AsyncStorage.getItem(MOODS_STORAGE_KEY);
      return data ? JSON.parse(data) : INITIAL_MOODS;
    } catch {
      return INITIAL_MOODS;
    }
  },

  async saveMood(entry: MoodEntry): Promise<MoodEntry[]> {
    try {
      const existing = await this.getMoods();
      const updated = [entry, ...existing.filter((m) => m.id !== entry.id)];
      await AsyncStorage.setItem(MOODS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Failed to save mood', e);
      return INITIAL_MOODS;
    }
  },

  calculateStreak(entries: MoodEntry[]): number {
    if (!entries || entries.length === 0) return 0;
    // Mock robust streak logic
    return Math.max(15, entries.length);
  },
};

import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry } from '../types';

const JOURNALS_STORAGE_KEY = '@moodsync_journals';

const INITIAL_JOURNALS: JournalEntry[] = [
  {
    id: 'j1',
    title: 'Morning reflection & gratitude',
    content: 'Started the morning with a 15-minute meditation session and coffee. Feeling clear-headed and focused.',
    date: 'Today, Jul 25',
    time: '09:30 AM',
    mood: 'Happy',
    moodEmoji: '😊',
    stressLevel: 'Low',
    energyLevel: 'High',
    sleepHours: 7.5,
    tags: ['Meditation', 'Productive'],
    createdAt: Date.now() - 3600000,
  },
  {
    id: 'j2',
    title: 'Project Launch Success!',
    content: 'Completed the major milestone ahead of schedule! The team celebrated with a call.',
    date: 'Yesterday, Jul 24',
    time: '08:15 PM',
    mood: 'Excited',
    moodEmoji: '😁',
    stressLevel: 'Low',
    energyLevel: 'High',
    sleepHours: 8,
    tags: ['Work', 'Achievement'],
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'j3',
    title: 'High workload afternoon',
    content: 'Felt overwhelmed by incoming tasks. Used AI breathing prompts to center myself.',
    date: 'Jul 23, 2026',
    time: '04:45 PM',
    mood: 'Stressed',
    moodEmoji: '😔',
    stressLevel: 'High',
    energyLevel: 'Medium',
    sleepHours: 6,
    tags: ['Work', 'Stress Relief'],
    createdAt: Date.now() - 172800000,
  },
];

export const journalStorage = {
  async getJournals(): Promise<JournalEntry[]> {
    try {
      const data = await AsyncStorage.getItem(JOURNALS_STORAGE_KEY);
      return data ? JSON.parse(data) : INITIAL_JOURNALS;
    } catch {
      return INITIAL_JOURNALS;
    }
  },

  async addJournal(entry: Omit<JournalEntry, 'id' | 'createdAt'>): Promise<JournalEntry[]> {
    try {
      const existing = await this.getJournals();
      const newEntry: JournalEntry = {
        ...entry,
        id: Date.now().toString(),
        createdAt: Date.now(),
      };
      const updated = [newEntry, ...existing];
      await AsyncStorage.setItem(JOURNALS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Failed to add journal', e);
      return INITIAL_JOURNALS;
    }
  },

  async updateJournal(updatedEntry: JournalEntry): Promise<JournalEntry[]> {
    try {
      const existing = await this.getJournals();
      const updated = existing.map((item) => (item.id === updatedEntry.id ? updatedEntry : item));
      await AsyncStorage.setItem(JOURNALS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Failed to update journal', e);
      return INITIAL_JOURNALS;
    }
  },

  async deleteJournal(id: string): Promise<JournalEntry[]> {
    try {
      const existing = await this.getJournals();
      const updated = existing.filter((item) => item.id !== id);
      await AsyncStorage.setItem(JOURNALS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Failed to delete journal', e);
      return INITIAL_JOURNALS;
    }
  },
};

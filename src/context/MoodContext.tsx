import React, { createContext, useContext, useState, useEffect } from 'react';
import { MoodEntry, MoodType } from '../types';
import { moodStorage } from '../storage/moodStorage';
import { moodService, MoodApiDTO } from '../services/mood.service';

interface MoodContextType {
  moods: MoodEntry[];
  todayMood: MoodEntry | null;
  streakDays: number;
  saveMood: (mood: MoodType, emoji: string, label: string, score: number, notes?: string) => Promise<void>;
  reloadMoods: () => Promise<void>;
}

const MoodContext = createContext<MoodContextType | undefined>(undefined);

export const MoodProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [todayMood, setTodayMood] = useState<MoodEntry | null>(null);

  const reloadMoods = async () => {
    try {
      const apiMoods = await moodService.getMoodHistory();
      if (apiMoods && apiMoods.length > 0) {
        const formatted: MoodEntry[] = apiMoods.map((m, idx) => {
          const createdDate = m.createdAt ? new Date(m.createdAt) : new Date();
          return {
            id: m.id ? m.id.toString() : (Date.now() + idx).toString(),
            date: createdDate.toISOString().split('T')[0],
            time: createdDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mood: (m.mood?.toLowerCase() as MoodType) || 'neutral',
            emoji: m.emoji || '😐',
            label: m.mood || 'Neutral',
            score: m.moodScore || 5,
            notes: m.note,
          };
        });
        setMoods(formatted);
        const todayStr = new Date().toISOString().split('T')[0];
        const match = formatted.find((m) => m.date === todayStr);
        if (match) setTodayMood(match);
        return;
      }
    } catch (e) {
      console.warn('Failed to load moods from backend, using local storage', e);
    }

    const localEntries = await moodStorage.getMoods();
    setMoods(localEntries);
    const todayStr = new Date().toISOString().split('T')[0];
    const match = localEntries.find((m) => m.date === todayStr);
    if (match) setTodayMood(match);
  };

  useEffect(() => {
    reloadMoods();
  }, []);

  const streakDays = moodStorage.calculateStreak(moods);

  const saveMood = async (mood: MoodType, emoji: string, label: string, score: number, notes?: string) => {
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mood,
      emoji,
      label,
      score,
      notes,
    };

    const updatedList = await moodStorage.saveMood(newEntry);
    setMoods(updatedList);
    setTodayMood(newEntry);

    try {
      await moodService.saveMood({
        mood: label,
        emoji,
        moodScore: score,
        note: notes,
      });
    } catch (e) {
      console.warn('Failed to sync mood to backend API', e);
    }
  };

  return (
    <MoodContext.Provider value={{ moods, todayMood, streakDays, saveMood, reloadMoods }}>
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
};

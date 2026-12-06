import React, { createContext, useContext, useState, useEffect } from 'react';
import { JournalEntry } from '../types';
import { journalStorage } from '../storage/journalStorage';
import { journalService, JournalApiDTO } from '../services/journal.service';

interface JournalContextType {
  journals: JournalEntry[];
  addJournal: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => Promise<void>;
  updateJournal: (entry: JournalEntry) => Promise<void>;
  deleteJournal: (id: string) => Promise<void>;
  searchJournals: (query: string, moodFilter?: string) => JournalEntry[];
  reloadJournals: () => Promise<void>;
}

const JournalContext = createContext<JournalContextType | undefined>(undefined);

export const JournalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [journals, setJournals] = useState<JournalEntry[]>([]);

  const reloadJournals = async () => {
    try {
      const apiJournals = await journalService.getJournals();
      if (apiJournals && apiJournals.length > 0) {
        const formatted: JournalEntry[] = apiJournals.map((j, idx) => {
          const createdDate = j.createdAt ? new Date(j.createdAt) : new Date();
          return {
            id: j.id ? j.id.toString() : (Date.now() + idx).toString(),
            title: j.title || 'Untitled',
            content: j.content || '',
            date: createdDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            time: createdDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mood: j.mood || 'Calm',
            moodEmoji: '📝',
            stressLevel: (j.stressLevel && j.stressLevel > 6 ? 'High' : j.stressLevel && j.stressLevel > 3 ? 'Medium' : 'Low') as 'Low' | 'Medium' | 'High',
            energyLevel: (j.energyLevel && j.energyLevel > 6 ? 'High' : j.energyLevel && j.energyLevel > 3 ? 'Medium' : 'Low') as 'Low' | 'Medium' | 'High',
            sleepHours: j.sleepHours || 7,
            tags: j.tags ? j.tags.split(',').map((t) => t.trim()) : [],
            createdAt: createdDate.getTime(),
          };
        });
        setJournals(formatted);
        return;
      }
    } catch (e) {
      console.warn('Failed to load journals from backend, using local storage', e);
    }

    const localData = await journalStorage.getJournals();
    setJournals(localData);
  };

  useEffect(() => {
    reloadJournals();
  }, []);

  const addJournal = async (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    const updatedLocal = await journalStorage.addJournal(entry);
    setJournals(updatedLocal);

    try {
      await journalService.createJournal({
        title: entry.title,
        content: entry.content,
        mood: entry.mood,
        stressLevel: entry.stressLevel === 'High' ? 8 : entry.stressLevel === 'Medium' ? 5 : 2,
        sleepHours: entry.sleepHours,
        energyLevel: entry.energyLevel === 'High' ? 8 : entry.energyLevel === 'Medium' ? 5 : 2,
        tags: entry.tags.join(','),
      });
    } catch (e) {
      console.warn('Failed to sync new journal to backend', e);
    }
  };

  const updateJournal = async (entry: JournalEntry) => {
    const updatedLocal = await journalStorage.updateJournal(entry);
    setJournals(updatedLocal);

    try {
      await journalService.updateJournal(entry.id, {
        title: entry.title,
        content: entry.content,
        mood: entry.mood,
        stressLevel: entry.stressLevel === 'High' ? 8 : entry.stressLevel === 'Medium' ? 5 : 2,
        sleepHours: entry.sleepHours,
        energyLevel: entry.energyLevel === 'High' ? 8 : entry.energyLevel === 'Medium' ? 5 : 2,
        tags: entry.tags.join(','),
      });
    } catch (e) {
      console.warn('Failed to update journal on backend', e);
    }
  };

  const deleteJournal = async (id: string) => {
    const updatedLocal = await journalStorage.deleteJournal(id);
    setJournals(updatedLocal);

    try {
      await journalService.deleteJournal(id);
    } catch (e) {
      console.warn('Failed to delete journal on backend', e);
    }
  };

  const searchJournals = (query: string, moodFilter?: string) => {
    return journals.filter((item) => {
      const matchesText =
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.content.toLowerCase().includes(query.toLowerCase());
      if (!moodFilter || moodFilter === 'All') return matchesText;
      return matchesText && item.mood === moodFilter.split(' ')[0];
    });
  };

  return (
    <JournalContext.Provider
      value={{ journals, addJournal, updateJournal, deleteJournal, searchJournals, reloadJournals }}
    >
      {children}
    </JournalContext.Provider>
  );
};

export const useJournal = () => {
  const context = useContext(JournalContext);
  if (!context) {
    throw new Error('useJournal must be used within a JournalProvider');
  }
  return context;
};

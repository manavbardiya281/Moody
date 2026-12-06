export type MoodType = 'excited' | 'happy' | 'calm' | 'neutral' | 'sad' | 'crying' | 'angry' | 'sleepy';

export interface MoodEntry {
  id: string;
  date: string; // ISO String or YYYY-MM-DD
  time: string; // e.g. "10:20 AM"
  mood: MoodType;
  emoji: string;
  label: string;
  score: number; // 1 to 10
  notes?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
  mood: string;
  moodEmoji: string;
  stressLevel: 'Low' | 'Medium' | 'High';
  energyLevel: 'Low' | 'Medium' | 'High';
  sleepHours: number;
  tags: string[];
  createdAt: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  country: string;
  emergencyContact: string;
  guardianEmail: string;
  avatarUrl?: string;
  joinedDate: string;
  // backend-synced fields
  backendId?: number;
  role?: string;
  isVerified?: boolean;
  isActive?: boolean;
}

export interface AppSettings {
  darkMode: boolean;
  pushNotifications: boolean;
  dailyReminderTime: string;
  biometricLock: boolean;
  cloudBackup: boolean;
  language: string;
}

// Auth API response shapes
export interface AuthApiResponse {
  token: string;
  refreshToken: string;
  user: BackendUser;
}

export interface BackendUser {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  gender?: string;
  age?: number;
  country?: string;
  emergencyContact?: string;
  guardianEmail?: string;
  profileImageUrl?: string;
  isVerified?: boolean;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

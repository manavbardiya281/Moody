import { apiRequest } from './api';

export interface MoodApiDTO {
  id?: number;
  userId?: number;
  mood: string;
  emoji: string;
  moodScore: number;
  stressLevel?: number;
  energyLevel?: number;
  note?: string;
  createdAt?: string;
}

export const moodService = {
  async saveMood(entry: MoodApiDTO): Promise<MoodApiDTO> {
    return apiRequest<MoodApiDTO>('/moods', {
      method: 'POST',
      body: JSON.stringify(entry),
    });
  },

  async getTodayMood(): Promise<MoodApiDTO | null> {
    return apiRequest<MoodApiDTO | null>('/moods/today', {
      method: 'GET',
    });
  },

  async getMoodHistory(): Promise<MoodApiDTO[]> {
    return apiRequest<MoodApiDTO[]>('/moods/history', {
      method: 'GET',
    });
  },

  async deleteMood(id: number | string): Promise<void> {
    return apiRequest(`/moods/${id}`, {
      method: 'DELETE',
    });
  },
};

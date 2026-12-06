import { apiRequest } from './api';

export interface JournalApiDTO {
  id?: number | string;
  userId?: number;
  title: string;
  content: string;
  mood?: string;
  stressLevel?: number;
  sleepHours?: number;
  energyLevel?: number;
  tags?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const journalService = {
  async createJournal(entry: JournalApiDTO): Promise<JournalApiDTO> {
    return apiRequest<JournalApiDTO>('/journals', {
      method: 'POST',
      body: JSON.stringify(entry),
    });
  },

  async getJournals(): Promise<JournalApiDTO[]> {
    return apiRequest<JournalApiDTO[]>('/journals', {
      method: 'GET',
    });
  },

  async getJournalById(id: number | string): Promise<JournalApiDTO> {
    return apiRequest<JournalApiDTO>(`/journals/${id}`, {
      method: 'GET',
    });
  },

  async updateJournal(id: number | string, entry: JournalApiDTO): Promise<JournalApiDTO> {
    return apiRequest<JournalApiDTO>(`/journals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(entry),
    });
  },

  async deleteJournal(id: number | string): Promise<void> {
    return apiRequest(`/journals/${id}`, {
      method: 'DELETE',
    });
  },

  async searchJournals(query?: string, mood?: string): Promise<JournalApiDTO[]> {
    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (mood) params.append('mood', mood);

    const queryString = params.toString();
    const endpoint = queryString ? `/journals/search?${queryString}` : '/journals';

    return apiRequest<JournalApiDTO[]>(endpoint, {
      method: 'GET',
    });
  },
};

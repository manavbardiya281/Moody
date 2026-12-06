import { apiRequest } from './api';

export interface SosHistoryResponse {
  id?: number;
  userId?: number;
  latitude?: number;
  longitude?: number;
  status?: string;
  triggeredAt?: string;
}

export const sosService = {
  async triggerSos(latitude?: number, longitude?: number): Promise<SosHistoryResponse> {
    return apiRequest<SosHistoryResponse>('/sos/trigger', {
      method: 'POST',
      body: JSON.stringify({ latitude, longitude }),
    });
  },

  async getSosHistory(): Promise<SosHistoryResponse[]> {
    return apiRequest<SosHistoryResponse[]>('/sos/history', {
      method: 'GET',
    });
  },
};

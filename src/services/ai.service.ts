import { apiRequest } from './api';

export interface PredictionResponse {
  userId?: number;
  predictedMood?: string;
  confidence?: number;
  explanation?: string;
  recommendation?: string;
}

export interface BehaviourAnalysisResponse {
  id?: number;
  userId?: number;
  behaviourScore?: number;
  stressPattern?: string;
  sleepPattern?: string;
  activityPattern?: string;
  generatedAt?: string;
}

export const aiService = {
  async predictTomorrowMood(): Promise<PredictionResponse> {
    return apiRequest<PredictionResponse>('/ai/predict', {
      method: 'GET',
    });
  },

  async getBehaviourAnalysis(): Promise<BehaviourAnalysisResponse> {
    return apiRequest<BehaviourAnalysisResponse>('/ai/behaviour', {
      method: 'GET',
    });
  },

  async getRagSummary(): Promise<{ summary: string }> {
    return apiRequest<{ summary: string }>('/ai/rag-summary', {
      method: 'GET',
    });
  },
};

import { apiRequest } from './api';

export interface AnalyticsDashboard {
  averageMoodScore?: number;
  totalJournals?: number;
  totalMoodLogs?: number;
  currentStreak?: number;
  stressTrend?: string;
  energyTrend?: string;
}

export interface ReportResponse {
  reportType?: string;
  summary?: string;
  wellnessScore?: number;
  generatedAt?: string;
}

export const analyticsService = {
  async getDashboard(): Promise<AnalyticsDashboard> {
    return apiRequest<AnalyticsDashboard>('/analytics/dashboard', {
      method: 'GET',
    });
  },

  async getWeeklyReport(): Promise<ReportResponse> {
    return apiRequest<ReportResponse>('/reports/weekly', {
      method: 'GET',
    });
  },

  async getMonthlyReport(): Promise<ReportResponse> {
    return apiRequest<ReportResponse>('/reports/monthly', {
      method: 'GET',
    });
  },
};

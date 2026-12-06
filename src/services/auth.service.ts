import { apiRequest } from './api';
import { AuthApiResponse } from '../types';

export interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
  gender?: string;
  age?: number;
  country?: string;
  emergencyContact?: string;
  guardianEmail?: string;
}

export const authService = {
  async register(payload: RegisterPayload): Promise<AuthApiResponse> {
    return apiRequest<AuthApiResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async login(email: string, password: string): Promise<AuthApiResponse> {
    return apiRequest<AuthApiResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async refreshToken(refreshToken: string): Promise<AuthApiResponse> {
    return apiRequest<AuthApiResponse>('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  },

  async logout(refreshToken: string): Promise<void> {
    try {
      await apiRequest('/auth/logout', {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
      });
    } catch (e) {
      console.warn('Logout API failed or server unreachable', e);
    }
  },
};

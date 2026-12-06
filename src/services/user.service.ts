import { apiRequest } from './api';
import { BackendUser } from '../types';

export interface UpdateProfileRequest {
  name: string;
  email: string;
  phone?: string;
  gender?: string;
  age?: number;
  country?: string;
  emergencyContact?: string;
  guardianEmail?: string;
}

export const userService = {
  async getProfile(): Promise<BackendUser> {
    return apiRequest<BackendUser>('/users/profile', {
      method: 'GET',
    });
  },

  async updateProfile(data: UpdateProfileRequest): Promise<BackendUser> {
    return apiRequest<BackendUser>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async uploadProfileImage(file: File | Blob | any): Promise<{ profileImageUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return apiRequest<{ profileImageUrl: string }>('/users/profile/image', {
      method: 'POST',
      body: formData,
    });
  },
};

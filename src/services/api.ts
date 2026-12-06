import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Base API URL configuration
// Android Emulator uses 10.0.2.2 to access host localhost. iOS / Web use localhost.
const DEFAULT_DEV_URL = Platform.OS === 'android' ? 'http://10.0.2.2:8080/api' : 'http://localhost:8080/api';

export const API_BASE_URL = DEFAULT_DEV_URL;

export interface ApiOptions extends RequestInit {
  headers?: Record<string, string>;
}

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  try {
    const token = await AsyncStorage.getItem('jwtToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  } catch (e) {
    console.error('Failed to get token from storage', e);
  }
  return headers;
}

export async function apiRequest<T = any>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  
  const authHeaders = await getAuthHeaders();
  const combinedHeaders = {
    ...authHeaders,
    ...options.headers,
  };

  // If body is FormData, delete Content-Type to let browser/fetch set boundary
  if (options.body instanceof FormData) {
    delete combinedHeaders['Content-Type'];
  }

  const response = await fetch(url, {
    ...options,
    headers: combinedHeaders,
  });

  if (response.status === 401) {
    // Attempt token refresh if available
    const refreshToken = await AsyncStorage.getItem('refreshToken');
    if (refreshToken && !endpoint.includes('/auth/')) {
      try {
        const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });
        if (refreshRes.ok) {
          const refreshData = await refreshRes.json();
          if (refreshData.token) {
            await AsyncStorage.setItem('jwtToken', refreshData.token);
            if (refreshData.refreshToken) {
              await AsyncStorage.setItem('refreshToken', refreshData.refreshToken);
            }
            // Retry original request with new token
            combinedHeaders['Authorization'] = `Bearer ${refreshData.token}`;
            const retryRes = await fetch(url, {
              ...options,
              headers: combinedHeaders,
            });
            if (retryRes.ok) {
              const text = await retryRes.text();
              return text ? JSON.parse(text) : ({} as T);
            }
          }
        }
      } catch (err) {
        console.warn('Token refresh failed', err);
      }
    }
  }

  if (!response.ok) {
    let errorData: any;
    try {
      const text = await response.text();
      errorData = text ? JSON.parse(text) : text;
    } catch {
      errorData = response.statusText;
    }
    const message = typeof errorData === 'string' ? errorData : (errorData?.message || errorData?.error || 'API Request Failed');
    throw new ApiError(message, response.status, errorData);
  }

  const responseText = await response.text();
  if (!responseText) {
    return {} as T;
  }

  try {
    return JSON.parse(responseText);
  } catch {
    return responseText as unknown as T;
  }
}

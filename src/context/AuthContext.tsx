import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, BackendUser } from '../types';
import { userStorage, DEFAULT_USER } from '../storage/userStorage';
import { authService, RegisterPayload } from '../services/auth.service';
import { userService } from '../services/user.service';
import { ApiError } from '../services/api';

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updated: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function backendUserToProfile(backendUser: BackendUser, existingProfile?: UserProfile): UserProfile {
  return {
    name: backendUser.name || existingProfile?.name || '',
    email: backendUser.email || existingProfile?.email || '',
    phone: backendUser.phone || existingProfile?.phone || '',
    age: backendUser.age?.toString() || existingProfile?.age || '',
    gender: backendUser.gender || existingProfile?.gender || '',
    country: backendUser.country || existingProfile?.country || '',
    emergencyContact: backendUser.emergencyContact || existingProfile?.emergencyContact || '',
    guardianEmail: backendUser.guardianEmail || existingProfile?.guardianEmail || '',
    avatarUrl: backendUser.profileImageUrl || existingProfile?.avatarUrl,
    joinedDate: backendUser.createdAt
      ? new Date(backendUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      : existingProfile?.joinedDate || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    backendId: backendUser.id,
    role: backendUser.role,
    isVerified: backendUser.isVerified,
    isActive: backendUser.isActive,
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const initAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('jwtToken');
      const storedUser = await userStorage.getUser();
      if (storedUser) setUser(storedUser);

      if (token) {
        setIsAuthenticated(true);
        // Sync fresh profile from backend
        try {
          const profile = await userService.getProfile();
          const merged = backendUserToProfile(profile as any, storedUser);
          setUser(merged);
          await userStorage.saveUser(merged);
        } catch (e) {
          console.warn('Backend profile fetch failed, using stored local profile', e);
        }
      }
    } catch (e) {
      console.error('Failed to initialize auth', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    // This will throw ApiError on failure - let the caller handle it
    const res = await authService.login(email, password);
    await AsyncStorage.setItem('jwtToken', res.token);
    await AsyncStorage.setItem('refreshToken', res.refreshToken);

    const profile = backendUserToProfile(res.user, user);
    setUser(profile);
    setIsAuthenticated(true);
    await userStorage.saveUser(profile);
  };

  const register = async (payload: RegisterPayload) => {
    // This will throw ApiError on failure - let the caller handle it
    const res = await authService.register(payload);
    await AsyncStorage.setItem('jwtToken', res.token);
    await AsyncStorage.setItem('refreshToken', res.refreshToken);

    const profile = backendUserToProfile(res.user);
    setUser(profile);
    setIsAuthenticated(true);
    await userStorage.saveUser(profile);
  };

  const logout = async () => {
    try {
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (refreshToken) await authService.logout(refreshToken);
    } catch (e) {
      console.warn('Error during logout API call', e);
    } finally {
      await AsyncStorage.removeItem('jwtToken');
      await AsyncStorage.removeItem('refreshToken');
      setIsAuthenticated(false);
      setUser(DEFAULT_USER);
      await userStorage.saveUser(DEFAULT_USER);
    }
  };

  const updateUser = async (updatedFields: Partial<UserProfile>) => {
    const updated = { ...user, ...updatedFields };
    setUser(updated);
    await userStorage.saveUser(updated);

    try {
      await userService.updateProfile({
        name: updated.name,
        email: updated.email,
        phone: updated.phone,
        gender: updated.gender,
        age: updated.age ? parseInt(updated.age) : undefined,
        country: updated.country,
        emergencyContact: updated.emergencyContact,
        guardianEmail: updated.guardianEmail,
      });
    } catch (e) {
      console.warn('Failed to sync profile update to backend', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

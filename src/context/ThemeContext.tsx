import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppSettings } from '../types';
import { settingsStorage, DEFAULT_SETTINGS } from '../storage/settingsStorage';

interface ThemeContextType {
  settings: AppSettings;
  isDark: boolean;
  toggleDarkMode: () => Promise<void>;
  updateSettings: (updated: Partial<AppSettings>) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProviderCustom: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    settingsStorage.getSettings().then((data) => {
      setSettings(data);
    });
  }, []);

  const toggleDarkMode = async () => {
    const updated = { ...settings, darkMode: !settings.darkMode };
    setSettings(updated);
    await settingsStorage.saveSettings(updated);
  };

  const updateSettings = async (updatedFields: Partial<AppSettings>) => {
    const updated = { ...settings, ...updatedFields };
    setSettings(updated);
    await settingsStorage.saveSettings(updated);
  };

  return (
    <ThemeContext.Provider
      value={{ settings, isDark: settings.darkMode, toggleDarkMode, updateSettings }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeCustom = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeCustom must be used within a ThemeProviderCustom');
  }
  return context;
};

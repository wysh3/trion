import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  apiKey: string;
  setApiKey: (apiKey: string) => void;
  theme: 'light' | 'dark' | 'automatic';
  setTheme: (theme: 'light' | 'dark' | 'automatic') => void;
}

const chromeStorage = {
  getItem: async (name: string) => {
    const result = await chrome.storage.local.get(name);
    const value = result[name];
    return value ? JSON.parse(value) : null;
  },
  setItem: async (name: string, value: unknown) => {
    await chrome.storage.local.set({ [name]: JSON.stringify(value) });
  },
  removeItem: async (name: string) => {
    await chrome.storage.local.remove(name);
  },
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      apiKey: '',
      setApiKey: (apiKey) => set({ apiKey }),
      theme: 'automatic',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'settings-storage',
      storage: chromeStorage,
    }
  )
);
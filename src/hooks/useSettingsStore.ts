import { create } from 'zustand';
import { persist, StateStorage } from 'zustand/middleware';

interface SettingsState {
  apiKey: string;
  setApiKey: (apiKey: string) => void;
  theme: 'light' | 'dark' | 'automatic';
  setTheme: (theme: 'light' | 'dark' | 'automatic') => void;
}

const chromeStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    const result = await chrome.storage.local.get(name);
    return result[name] || null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await chrome.storage.local.set({ [name]: value });
  },
  removeItem: async (name: string): Promise<void> => {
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
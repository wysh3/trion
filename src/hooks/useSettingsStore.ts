import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface SettingsState {
  apiKey: string;
  setApiKey: (apiKey: string) => void;
  theme: 'light' | 'dark' | 'automatic';
  setTheme: (theme: 'light' | 'dark' | 'automatic') => void;
}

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
      storage: createJSONStorage(() => chrome.storage.local),
    }
  )
);
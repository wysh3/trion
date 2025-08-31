import { create } from 'zustand';

import { create } from 'zustand';

interface ImageState {
  view: 'main' | 'settings';
  garmentImageUrl: string | null;
  userImageUrl: string | null;
  defaultUserImageUrl: string | null;
  resultImageUrl: string | null;
  isLoading: boolean;
  error: string | null;
  setView: (view: 'main' | 'settings') => void;
  setGarmentImageUrl: (url: string | null) => void;
  setUserImageUrl: (url: string | null) => void;
  setDefaultUserImageUrl: (url: string | null) => void;
  setResultImageUrl: (url: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearImages: () => void;
}

export const useImageStore = create<ImageState>((set) => ({
  view: 'main',
  garmentImageUrl: null,
  userImageUrl: null,
  defaultUserImageUrl: null,
  resultImageUrl: null,
  isLoading: false,
  error: null,
  setView: (view) => set({ view }),
  setGarmentImageUrl: (url) => set({ garmentImageUrl: url, error: null }),
  setUserImageUrl: (url) => set({ userImageUrl: url, resultImageUrl: null, error: null }),
  setDefaultUserImageUrl: (url) => {
    set({ defaultUserImageUrl: url });
    if (url) {
      chrome.storage.local.set({ defaultUserImageUrl: url });
    } else {
      chrome.storage.local.remove('defaultUserImageUrl');
    }
  },
  setResultImageUrl: (url) => set({ resultImageUrl: url }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error: error, isLoading: false }),
  clearImages: () => set({ userImageUrl: null, resultImageUrl: null, error: null, isLoading: false }),
}));

// Load default user image from storage on startup
chrome.storage.local.get('defaultUserImageUrl', (data) => {
  if (data.defaultUserImageUrl) {
    useImageStore.getState().setDefaultUserImageUrl(data.defaultUserImageUrl);
  }
});
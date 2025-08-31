import { create } from 'zustand';

interface ImageState {
  view: 'main' | 'settings';
  garmentImageUrl: string | null;
  userImageUrl: string | null;
  defaultUserImageUrl: string | null;
  resultImageUrl: string | null;
  error: string | null;
  isLoading: boolean;
  setView: (view: 'main' | 'settings') => void;
  setGarmentImageUrl: (url: string | null) => void;
  setUserImageUrl: (url: string | null) => void;
  setDefaultUserImageUrl: (url: string | null) => void;
  setResultImageUrl: (url: string | null) => void;
  setError: (error: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  clearImages: () => void;
}

export const useImageStore = create<ImageState>((set) => ({
  view: 'main',
  garmentImageUrl: null,
  userImageUrl: null,
  defaultUserImageUrl: null,
  resultImageUrl: null,
  error: null,
  isLoading: false,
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
  setError: (error) => set({ error: error }),
  setIsLoading: (loading: boolean) => set({ isLoading: loading }),
  clearImages: () => set({ userImageUrl: null, resultImageUrl: null, error: null }),
}));

// Load default user image from storage on startup
chrome.storage.local.get('defaultUserImageUrl', (data) => {
  if (data.defaultUserImageUrl) {
    useImageStore.getState().setDefaultUserImageUrl(data.defaultUserImageUrl);
  }
});
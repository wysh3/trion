import { create } from 'zustand';

interface ImageState {
  view: 'main' | 'settings';
  garmentImageUrls: string[];
  userImageUrl: string | null;
  defaultUserImageUrl: string | null;
  resultImageUrl: string | null;
  error: string | null;
  isLoading: boolean;
  setView: (view: 'main' | 'settings') => void;
  setGarmentImageUrls: (urls: string[]) => void;
  addGarmentImageUrl: (url: string) => void;
  removeGarmentImageUrl: (index: number) => void;
  setUserImageUrl: (url: string | null) => void;
  setDefaultUserImageUrl: (url: string | null) => void;
  setResultImageUrl: (url: string | null) => void;
  setError: (error: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  clearImages: () => void;
}

export const useImageStore = create<ImageState>((set) => ({
  view: 'main',
  garmentImageUrls: [],
  userImageUrl: null,
  defaultUserImageUrl: null,
  resultImageUrl: null,
  error: null,
  isLoading: false,
  setView: (view) => set({ view }),
  setGarmentImageUrls: (urls) => set({ garmentImageUrls: urls, error: null }),
  addGarmentImageUrl: (url) => set((state) => ({
    garmentImageUrls: [...state.garmentImageUrls, url],
    error: null
  })),
  removeGarmentImageUrl: (index) => set((state) => ({
    garmentImageUrls: state.garmentImageUrls.filter((_, i) => i !== index),
    error: null
  })),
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
  clearImages: () => set({ userImageUrl: null, resultImageUrl: null, error: null, garmentImageUrls: [] }),
}));

// Load default user image from storage on startup
chrome.storage.local.get('defaultUserImageUrl', (data) => {
  if (data.defaultUserImageUrl) {
    useImageStore.getState().setDefaultUserImageUrl(data.defaultUserImageUrl);
  }
});
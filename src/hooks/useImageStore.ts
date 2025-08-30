import { create } from 'zustand';

interface ImageState {
  view: 'main' | 'settings';
  garmentImageUrl: string | null;
  userImageUrl: string | null;
  resultImageUrl: string | null;
  isLoading: boolean;
  error: string | null; // Add error state
  setView: (view: 'main' | 'settings') => void;
  setGarmentImageUrl: (url: string | null) => void;
  setUserImageUrl: (url: string | null) => void;
  setResultImageUrl: (url: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void; // Add error setter
  clearImages: () => void; // Add clear function
}

export const useImageStore = create<ImageState>((set) => ({
  view: 'main',
  garmentImageUrl: null,
  userImageUrl: null,
  resultImageUrl: null,
  isLoading: false,
  error: null,
  setView: (view) => set({ view }),
  setGarmentImageUrl: (url) => set({ garmentImageUrl: url, error: null }),
  setUserImageUrl: (url) => set({ userImageUrl: url, resultImageUrl: null, error: null }),
  setResultImageUrl: (url) => set({ resultImageUrl: url }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error: error, isLoading: false }),
  clearImages: () => set({ userImageUrl: null, resultImageUrl: null, error: null, isLoading: false }),
}));
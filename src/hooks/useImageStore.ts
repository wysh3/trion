import { create } from 'zustand';

interface ImageState {
  garmentImageUrl: string | null;
  userImageUrl: string | null;
  resultImageUrl: string | null;
  isLoading: boolean;
  setGarmentImageUrl: (url: string | null) => void;
  setUserImageUrl: (url: string | null) => void;
  setResultImageUrl: (url: string | null) => void;
  setIsLoading: (loading: boolean) => void;
}

export const useImageStore = create<ImageState>((set) => ({
  garmentImageUrl: null,
  userImageUrl: null,
  resultImageUrl: null,
  isLoading: false,
  setGarmentImageUrl: (url) => set({ garmentImageUrl: url }),
  setUserImageUrl: (url) => set({ userImageUrl: url }),
  setResultImageUrl: (url) => set({ resultImageUrl: url }),
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
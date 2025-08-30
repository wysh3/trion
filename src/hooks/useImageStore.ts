import { create } from "zustand";

interface ImageState {
  garmentImageUrl: string | null;
  userImageUrl: string | null;
  resultImageUrl: string | null;
  isLoading: boolean;
  error: string | null;
  setGarmentImageUrl: (url: string) => void;
  setUserImageUrl: (url: string) => void;
  setResultImageUrl: (url: string) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useImageStore = create<ImageState>((set) => ({
  garmentImageUrl: null,
  userImageUrl: null,
  resultImageUrl: null,
  isLoading: false,
  error: null,
  setGarmentImageUrl: (url) => set({ garmentImageUrl: url }),
  setUserImageUrl: (url) => set({ userImageUrl: url }),
  setResultImageUrl: (url) => set({ resultImageUrl: url }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error: error }),
}));
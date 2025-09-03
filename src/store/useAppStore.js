// src/store/useAppStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAppStore = create(
  persist(
    (set) => ({
      palettes: [],
      addPalette: (palette) =>
        set((state) => ({
          palettes: [...state.palettes, palette],
        })),
      removePalette: (id) =>
        set((state) => ({
          palettes: state.palettes.filter((p) => p.id !== id),
        })),
      clearPalettes: () => set({ palettes: [] }),
    }),
    {
      name: 'color-app-storage', // localStorage key
    }
  )
);

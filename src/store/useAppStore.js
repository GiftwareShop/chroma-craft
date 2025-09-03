// src/store/useAppStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAppStore = create(
  persist(
    (set) => ({
      // Current active palette
      colors: [],

      // Add a new color to the current palette
      addColor: (color) =>
        set((state) => ({
          colors: [...state.colors, { id: Date.now(), value: color }],
        })),

      // Update an existing color
      updateColor: (id, newColor) =>
        set((state) => ({
          colors: state.colors.map((c) =>
            c.id === id ? { ...c, value: newColor } : c
          ),
        })),

      // Remove a single color
      removeColor: (id) =>
        set((state) => ({
          colors: state.colors.filter((c) => c.id !== id),
        })),

      // Clear all colors
      clearColors: () => set({ colors: [] }),
    }),
    {
      name: 'color-palette-storage', // localStorage key
    }
  )
);

// src/store/useAppStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAppStore = create(
  persist(
    (set, get) => ({
      // Current active palette
      colors: [],
      
      // Saved palettes
      palettes: [],

      // Current color format for clipboard copying
      colorFormat: 'hex',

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

      // Save current colors as a palette
      savePalette: (name) => {
        const { colors } = get();
        if (colors.length === 0) return;
        
        const newPalette = {
          id: Date.now(),
          name: name || `Palette ${get().palettes.length + 1}`,
          colors: colors.map(c => c.value),
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          palettes: [newPalette, ...state.palettes],
        }));
      },

      // Load a palette into current colors
      loadPalette: (paletteId) => {
        const { palettes } = get();
        const palette = palettes.find(p => p.id === paletteId);
        if (palette) {
          set({
            colors: palette.colors.map((color, index) => ({
              id: Date.now() + index,
              value: color,
            })),
          });
        }
      },

      // Remove a saved palette
      removePalette: (paletteId) =>
        set((state) => ({
          palettes: state.palettes.filter(p => p.id !== paletteId),
        })),

      // Update palette name
      updatePaletteName: (paletteId, newName) =>
        set((state) => ({
          palettes: state.palettes.map(p =>
            p.id === paletteId ? { ...p, name: newName } : p
          ),
        })),

      // Clear all saved palettes
      clearPalettes: () => set({ palettes: [] }),

      // Set color format
      setColorFormat: (format) => set({ colorFormat: format }),
    }),
    {
      name: 'color-palette-storage', // localStorage key
    }
  )
);

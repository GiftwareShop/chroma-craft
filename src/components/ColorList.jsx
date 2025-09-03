// src/components/ColorList.jsx
import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import ColorItem from './ColorItem';

export default function ColorList() {
  const colors = useAppStore((state) => state.colors);
  const clearColors = useAppStore((state) => state.clearColors);
  const savePalette = useAppStore((state) => state.savePalette);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [paletteName, setPaletteName] = useState('');

  const handleSavePalette = () => {
    if (paletteName.trim()) {
      savePalette(paletteName.trim());
      setPaletteName('');
      setShowSaveDialog(false);
    }
  };

  const handleQuickSave = () => {
    savePalette(); // Uses default name
  };

  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Your Colors</h2>
        <div className="flex gap-2">
          {colors.length > 0 && (
            <>
              <button
                onClick={handleQuickSave}
                className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600"
                title="Save palette with default name"
              >
                Quick Save
              </button>
              <button
                onClick={() => setShowSaveDialog(true)}
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                title="Save palette with custom name"
              >
                Save As...
              </button>
              <button
                onClick={clearColors}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
              >
                Clear All
              </button>
            </>
          )}
        </div>
      </div>

      {showSaveDialog && (
        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
          <label htmlFor="palette-name" className="block text-sm font-medium mb-2">
            Palette Name:
          </label>
          <div className="flex gap-2">
            <input
              id="palette-name"
              type="text"
              value={paletteName}
              onChange={(e) => setPaletteName(e.target.value)}
              placeholder="Enter palette name..."
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              onKeyPress={(e) => e.key === 'Enter' && handleSavePalette()}
              autoFocus
            />
            <button
              onClick={handleSavePalette}
              disabled={!paletteName.trim()}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Save
            </button>
            <button
              onClick={() => {
                setShowSaveDialog(false);
                setPaletteName('');
              }}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {colors.length === 0 ? (
        <p className="text-gray-500 text-sm">No colors yet. Add one above!</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {colors.map((c) => (
            <ColorItem key={c.id} color={c} />
          ))}
        </div>
      )}
    </div>
  );
}

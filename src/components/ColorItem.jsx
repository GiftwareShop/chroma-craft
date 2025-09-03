// src/components/ColorItem.jsx
import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useAppStore } from '../store/useAppStore';

export default function ColorItem({ color }) {
  const updateColor = useAppStore((state) => state.updateColor);
  const removeColor = useAppStore((state) => state.removeColor);
  const [editing, setEditing] = useState(false);
  const [currentColor, setCurrentColor] = useState(color.value);

  const handleSave = () => {
    updateColor(color.id, currentColor);
    setEditing(false);
  };

  return (
    <div className="relative">
      <div
        className="w-20 h-20 rounded-lg shadow-md cursor-pointer border border-gray-300"
        style={{ backgroundColor: color.value }}
        onClick={() => setEditing(true)}
      />
      <button
        onClick={() => removeColor(color.id)}
        className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1 py-0.5 rounded"
      >
        ✕
      </button>

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-medium mb-3">Edit Color</h3>
            <HexColorPicker color={currentColor} onChange={setCurrentColor} />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setEditing(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

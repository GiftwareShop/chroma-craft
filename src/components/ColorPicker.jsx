// src/components/ColorPicker.jsx
import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useAppStore } from '../store/useAppStore';

export default function ColorPicker() {
  const [color, setColor] = useState('#ff5733');
  const addColor = useAppStore((state) => state.addColor);

  const handleAdd = () => {
    addColor(color);
  };

  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
      <h2 className="text-lg font-semibold mb-3">Add a Color</h2>
      <HexColorPicker color={color} onChange={setColor} />
      <div className="flex items-center justify-between mt-4">
        <span
          className="px-4 py-2 rounded-md border text-sm"
          style={{ backgroundColor: color }}
        >
          {color.toUpperCase()}
        </span>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 shadow"
        >
          Add Color
        </button>
      </div>
    </div>
  );
}

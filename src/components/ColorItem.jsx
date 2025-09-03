// src/components/ColorItem.jsx
import { useAppStore } from '../store/useAppStore';

export default function ColorItem({ color }) {
  const removeColor = useAppStore((state) => state.removeColor);

  return (
    <div className="relative group">
      <div
        className="w-20 h-20 rounded-xl shadow-md border-2 border-gray-200"
        style={{ backgroundColor: color.value }}
        title={color.value}
      />
      <button
        onClick={() => removeColor(color.id)}
        className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full hover:bg-red-600 transition-colors shadow-md opacity-0 group-hover:opacity-100"
        title="Remove color"
      >
        ✕
      </button>
    </div>
  );
}

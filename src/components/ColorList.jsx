// src/components/ColorList.jsx
import { useAppStore } from '../store/useAppStore';
import ColorItem from './ColorItem';

export default function ColorList() {
  const colors = useAppStore((state) => state.colors);
  const clearColors = useAppStore((state) => state.clearColors);

  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Your Colors</h2>
        {colors.length > 0 && (
          <button
            onClick={clearColors}
            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
          >
            Clear All
          </button>
        )}
      </div>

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

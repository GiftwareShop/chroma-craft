// src/components/PaletteList.jsx
import { useAppStore } from '../store/useAppStore';

export default function PaletteList() {
  const palettes = useAppStore((state) => state.palettes);
  const removePalette = useAppStore((state) => state.removePalette);
  const clearPalettes = useAppStore((state) => state.clearPalettes);

  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Saved Palettes</h2>
        {palettes.length > 0 && (
          <button
            onClick={clearPalettes}
            className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md"
          >
            Clear All
          </button>
        )}
      </div>

      {palettes.length === 0 ? (
        <p className="text-gray-500">No palettes yet. Add one above!</p>
      ) : (
        <div className="space-y-3">
          {palettes.map((p) => (
            <div
              key={p.id}
              className="flex justify-between items-center p-2 border rounded-md bg-gray-50 dark:bg-gray-700"
            >
              <div>
                <h3 className="font-medium">{p.name}</h3>
                <div className="flex gap-1 mt-1">
                  {p.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <button
                onClick={() => removePalette(p.id)}
                className="px-2 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

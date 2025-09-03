// src/components/PaletteList.jsx
import { useAppStore } from '../store/useAppStore';

export default function PaletteList() {
  const palettes = useAppStore((state) => state.palettes);
  const removePalette = useAppStore((state) => state.removePalette);
  const clearPalettes = useAppStore((state) => state.clearPalettes);
  const loadPalette = useAppStore((state) => state.loadPalette);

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
              className="flex justify-between items-center p-3 border rounded-md bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <div className="flex-1">
                <h3 className="font-medium text-sm">{p.name}</h3>
                <div className="flex gap-1 mt-2">
                  {p.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded border border-gray-300 dark:border-gray-600"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(p.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2 ml-3">
                <button
                  onClick={() => loadPalette(p.id)}
                  className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded"
                  title="Load this palette"
                >
                  Load
                </button>
                <button
                  onClick={() => removePalette(p.id)}
                  className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded"
                  title="Delete this palette"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

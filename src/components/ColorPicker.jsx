// src/components/ColorPicker.jsx
import { useAppStore } from '../store/useAppStore';

export default function ColorPicker() {
  const addPalette = useAppStore((state) => state.addPalette);

  const handleAddPalette = () => {
    const newPalette = {
      id: Date.now(),
      name: `Palette ${Math.floor(Math.random() * 1000)}`,
      colors: [
        '#FF5733',
        '#FFC300',
        '#DAF7A6',
        '#C70039',
        '#900C3F',
      ],
    };
    addPalette(newPalette);
  };

  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
      <h2 className="text-lg font-semibold mb-2">Color Picker</h2>
      <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">
        Click the button below to generate a sample palette.
      </p>
      <button
        onClick={handleAddPalette}
        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow"
      >
        Generate Palette
      </button>
    </div>
  );
}

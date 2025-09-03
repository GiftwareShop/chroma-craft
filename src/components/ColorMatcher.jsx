// src/components/ColorMatcher.jsx
import { useState, useMemo } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useAppStore } from '../store/useAppStore';
import {
  getComplementaryColor,
  getSplitComplementaryColors,
  getAnalogousColors,
  getTriadicColors,
  getMonochromaticColors,
  getColorName
} from '../utils/colorUtils';

export default function ColorMatcher() {
  const [selectedColor, setSelectedColor] = useState('#ff5733');
  
  const addColor = useAppStore((state) => state.addColor);

  // Generate color suggestions
  const complementaryColor = useMemo(() => {
    return getComplementaryColor(selectedColor);
  }, [selectedColor]);

  const splitComplementaryColors = useMemo(() => {
    return getSplitComplementaryColors(selectedColor);
  }, [selectedColor]);

  const analogousColors = useMemo(() => {
    return getAnalogousColors(selectedColor, 5);
  }, [selectedColor]);

  const triadicColors = useMemo(() => {
    return getTriadicColors(selectedColor);
  }, [selectedColor]);

  const monochromaticColors = useMemo(() => {
    return getMonochromaticColors(selectedColor, 5);
  }, [selectedColor]);

  const handleAddColor = (color) => {
    addColor(color);
  };

  const ColorSwatch = ({ color, label, showName = false }) => (
    <div className="flex flex-col items-center">
      <div
        className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer hover:scale-105 transition-transform shadow-md"
        style={{ backgroundColor: color }}
        onClick={() => handleAddColor(color)}
        title={`Add ${color} to palette`}
      />
      <span className="text-xs mt-1 text-center text-gray-600">
        {color.toUpperCase()}
      </span>
      {showName && (
        <span className="text-xs text-gray-500">
          {getColorName(color)}
        </span>
      )}
    </div>
  );

  const ColorGrid = ({ colors, title, showNames = false }) => (
    <div className="mb-6">
      <h3 className="text-md font-semibold mb-3 text-gray-800">
        {title}
      </h3>
      <div className="grid grid-cols-5 gap-3">
        {colors.map((color, index) => (
          <ColorSwatch
            key={`${color}-${index}`}
            color={color}
            label={color}
            showName={showNames}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-4 bg-white mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Color Suggestions</h2>
      </div>

      {/* Color Picker */}
      <div className="mb-6">
        <h3 className="text-md font-semibold mb-3 text-gray-800">
          Base Color
        </h3>
        <div className="flex flex-col items-center">
          <HexColorPicker color={selectedColor} onChange={setSelectedColor} />
          <div className="mt-3 flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer hover:scale-105 transition-transform shadow-md"
              style={{ backgroundColor: selectedColor }}
              onClick={() => handleAddColor(selectedColor)}
              title={`Add ${selectedColor} to palette`}
            />
            <div>
              <div className="font-mono text-sm">{selectedColor.toUpperCase()}</div>
              <div className="text-xs text-gray-500">{getColorName(selectedColor)}</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <ColorGrid
          colors={[complementaryColor].filter(Boolean)}
          title="Complementary Color"
          showNames={true}
        />

        <ColorGrid
          colors={splitComplementaryColors}
          title="Split-Complementary Colors"
          showNames={true}
        />

        <ColorGrid
          colors={analogousColors}
          title="Analogous Colors"
          showNames={true}
        />

        <ColorGrid
          colors={triadicColors}
          title="Triadic Colors"
          showNames={true}
        />

        <ColorGrid
          colors={monochromaticColors}
          title="Monochromatic Variations"
          showNames={true}
        />
      </div>

      <div className="mt-6 p-3 bg-gray-50 rounded-md">
        <p className="text-sm text-gray-600">
          💡 Click on any color swatch to add it to your current palette!
        </p>
      </div>
    </div>
  );
}

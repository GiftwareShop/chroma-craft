// src/components/ColorMatcher.jsx
import { useState, useMemo, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useAppStore } from '../store/useAppStore';
import {
  getComplementaryColor,
  getSplitComplementaryColors,
  getAnalogousColors,
  getTriadicColors,
  getMonochromaticColors,
  getColorName,
  preloadCommonColors
} from '../utils/colorUtils';

export default function ColorMatcher() {
  const [selectedColor, setSelectedColor] = useState('#ff5733');
  
  const addColor = useAppStore((state) => state.addColor);

  // Preload common colors on component mount
  useEffect(() => {
    preloadCommonColors();
  }, []);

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
    <div className="flex flex-col items-center group">
      <div
        className="w-16 h-16 rounded-xl border-2 border-gray-200 cursor-pointer hover:scale-110 transition-all duration-200 shadow-md hover:shadow-xl group-hover:border-gray-300"
        style={{ backgroundColor: color }}
        onClick={() => handleAddColor(color)}
        title={`Add ${color} to palette`}
      />
      <span className="text-xs mt-2 text-center text-gray-700 font-medium">
        {color.toUpperCase()}
      </span>
      {showName && (
        <span className="text-xs text-gray-500 font-medium">
          {getColorName(color)}
        </span>
      )}
    </div>
  );

  const ColorGrid = ({ colors, title, showNames = false }) => (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        {title}
      </h3>
      <div className="grid grid-cols-5 gap-4">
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
    <div className="p-6 bg-white mb-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-1">Color Suggestions</h2>
          <p className="text-sm text-gray-500">Discover harmonious color combinations</p>
        </div>
      </div>

      {/* Color Picker */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          Base Color
        </h3>
        <div className="flex flex-col items-center">
          <div className="p-4 bg-gray-50 rounded-xl mb-4">
            <HexColorPicker color={selectedColor} onChange={setSelectedColor} />
          </div>
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <div
              className="w-16 h-16 rounded-xl border-3 border-gray-200 cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              style={{ backgroundColor: selectedColor }}
              onClick={() => handleAddColor(selectedColor)}
              title={`Add ${selectedColor} to palette`}
            />
            <div className="flex-1">
              <div className="font-mono text-lg font-semibold text-gray-800 mb-1">{selectedColor.toUpperCase()}</div>
              <div className="text-sm text-gray-600 font-medium mb-2">{getColorName(selectedColor)}</div>
              <input
                type="text"
                value={selectedColor}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                    setSelectedColor(value);
                  }
                }}
                placeholder="#000000"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
              />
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

      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">💡</span>
          </div>
          <p className="text-sm text-gray-700 font-medium">
            Click on any color swatch to add it to your current palette!
          </p>
        </div>
      </div>
    </div>
  );
}

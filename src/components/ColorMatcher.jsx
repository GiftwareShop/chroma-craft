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
  preloadCommonColors,
  hexToRgb,
  rgbToHsl,
  rgbToHex,
  hslToRgb
} from '../utils/colorUtils';

export default function ColorMatcher() {
  const [selectedColor, setSelectedColor] = useState('#ff5733');
  
  const addColor = useAppStore((state) => state.addColor);
  const colorFormat = useAppStore((state) => state.colorFormat);
  const setColorFormat = useAppStore((state) => state.setColorFormat);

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

  const getFormattedColorValue = () => {
    switch (colorFormat) {
      case 'rgb':
        const rgb = hexToRgb(selectedColor);
        return rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : selectedColor;
      case 'hsl':
        const rgbForHsl = hexToRgb(selectedColor);
        if (rgbForHsl) {
          const hsl = rgbToHsl(rgbForHsl.r, rgbForHsl.g, rgbForHsl.b);
          return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        }
        return selectedColor;
      default:
        return selectedColor.toUpperCase();
    }
  };

  const getCurrentRgb = () => {
    return hexToRgb(selectedColor) || { r: 0, g: 0, b: 0 };
  };

  const getCurrentHsl = () => {
    const rgb = hexToRgb(selectedColor);
    if (rgb) {
      return rgbToHsl(rgb.r, rgb.g, rgb.b);
    }
    return { h: 0, s: 0, l: 0 };
  };

  const handleRgbChange = (component, value) => {
    const rgb = getCurrentRgb();
    const newRgb = { ...rgb, [component]: parseInt(value) };
    setSelectedColor(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  };

  const handleHslChange = (component, value) => {
    const hsl = getCurrentHsl();
    const newHsl = { ...hsl, [component]: parseInt(value) };
    const rgb = hslToRgb(newHsl.h, newHsl.s, newHsl.l);
    setSelectedColor(rgbToHex(rgb.r, rgb.g, rgb.b));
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
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Base Color
          </h3>
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setColorFormat('hex')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                colorFormat === 'hex'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              HEX
            </button>
            <button
              onClick={() => setColorFormat('rgb')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                colorFormat === 'rgb'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              RGB
            </button>
            <button
              onClick={() => setColorFormat('hsl')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                colorFormat === 'hsl'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              HSL
            </button>
          </div>
        </div>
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
              <div className="font-mono text-lg font-semibold text-gray-800 mb-1">{getFormattedColorValue()}</div>
              <div className="text-sm text-gray-600 font-medium mb-2">{getColorName(selectedColor)}</div>
              
              {/* HEX Input */}
              {colorFormat === 'hex' && (
                <input
                  type="text"
                  value={selectedColor}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                      setSelectedColor(value);
                    }
                  }}
                  onPaste={(e) => {
                    e.preventDefault();
                    const pastedText = e.clipboardData.getData('text');
                    // Clean the pasted text - remove any whitespace and ensure it starts with #
                    let cleanText = pastedText.trim().toUpperCase();
                    if (!cleanText.startsWith('#')) {
                      cleanText = '#' + cleanText;
                    }
                    // Validate and set if it's a valid hex color
                    if (/^#[0-9A-F]{6}$/.test(cleanText)) {
                      setSelectedColor(cleanText);
                    } else if (/^#[0-9A-F]{3}$/.test(cleanText)) {
                      // Convert 3-digit hex to 6-digit
                      const hex = cleanText.slice(1);
                      const expandedHex = '#' + hex.split('').map(char => char + char).join('');
                      setSelectedColor(expandedHex);
                    }
                  }}
                  placeholder="#000000"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
                />
              )}

              {/* RGB Sliders */}
              {colorFormat === 'rgb' && (
                <div className="space-y-3">
                  {['r', 'g', 'b'].map((component) => {
                    const rgb = getCurrentRgb();
                    const value = rgb[component];
                    const label = component.toUpperCase();
                    const color = component === 'r' ? 'red' : component === 'g' ? 'green' : 'blue';
                    
                    return (
                      <div key={component} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">{label}</label>
                          <span className="text-sm font-mono text-gray-600">{value}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="255"
                          value={value}
                          onChange={(e) => handleRgbChange(component, e.target.value)}
                          className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-${color}`}
                          style={{
                            background: `linear-gradient(to right, 
                              ${color === 'red' ? '#000000' : '#000000'} 0%, 
                              ${color === 'red' ? `rgb(${value}, 0, 0)` : 
                                color === 'green' ? `rgb(0, ${value}, 0)` : 
                                `rgb(0, 0, ${value})`} 100%)`
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              )}

              {/* HSL Sliders */}
              {colorFormat === 'hsl' && (
                <div className="space-y-3">
                  {[
                    { key: 'h', label: 'Hue', min: 0, max: 360, unit: '°' },
                    { key: 's', label: 'Saturation', min: 0, max: 100, unit: '%' },
                    { key: 'l', label: 'Lightness', min: 0, max: 100, unit: '%' }
                  ].map(({ key, label, min, max, unit }) => {
                    const hsl = getCurrentHsl();
                    const value = hsl[key];
                    
                    return (
                      <div key={key} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium text-gray-700">{label}</label>
                          <span className="text-sm font-mono text-gray-600">{value}{unit}</span>
                        </div>
                        <input
                          type="range"
                          min={min}
                          max={max}
                          value={value}
                          onChange={(e) => handleHslChange(key, e.target.value)}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                          style={{
                            background: key === 'h' 
                              ? `linear-gradient(to right, 
                                  hsl(0, ${hsl.s}%, ${hsl.l}%) 0%, 
                                  hsl(60, ${hsl.s}%, ${hsl.l}%) 16.66%, 
                                  hsl(120, ${hsl.s}%, ${hsl.l}%) 33.33%, 
                                  hsl(180, ${hsl.s}%, ${hsl.l}%) 50%, 
                                  hsl(240, ${hsl.s}%, ${hsl.l}%) 66.66%, 
                                  hsl(300, ${hsl.s}%, ${hsl.l}%) 83.33%, 
                                  hsl(360, ${hsl.s}%, ${hsl.l}%) 100%)`
                              : key === 's'
                              ? `linear-gradient(to right, 
                                  hsl(${hsl.h}, 0%, ${hsl.l}%) 0%, 
                                  hsl(${hsl.h}, 100%, ${hsl.l}%) 100%)`
                              : `linear-gradient(to right, 
                                  hsl(${hsl.h}, ${hsl.s}%, 0%) 0%, 
                                  hsl(${hsl.h}, ${hsl.s}%, 50%) 50%, 
                                  hsl(${hsl.h}, ${hsl.s}%, 100%) 100%)`
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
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

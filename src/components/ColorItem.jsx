// src/components/ColorItem.jsx
import { useAppStore } from '../store/useAppStore';
import { useClipboard } from '../hooks/useClipboard';
import { hexToRgb, rgbToHsl, rgbToHex, hslToRgb } from '../utils/colorUtils';
import Toast from './Toast';

export default function ColorItem({ color }) {
  const removeColor = useAppStore((state) => state.removeColor);
  const colorFormat = useAppStore((state) => state.colorFormat);
  const { copyToClipboard, toastPosition, isToastVisible, hideToast } = useClipboard();

  const getFormattedColorValue = (hexColor) => {
    switch (colorFormat) {
      case 'rgb':
        const rgb = hexToRgb(hexColor);
        return rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : hexColor;
      case 'hsl':
        const rgbForHsl = hexToRgb(hexColor);
        if (rgbForHsl) {
          const hsl = rgbToHsl(rgbForHsl.r, rgbForHsl.g, rgbForHsl.b);
          return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        }
        return hexColor;
      default:
        return hexColor.toUpperCase();
    }
  };

  const handleColorClick = (event) => {
    const formattedValue = getFormattedColorValue(color.value);
    copyToClipboard(formattedValue, colorFormat, event);
  };

  return (
    <>
      <div className="relative group">
        <div
          className="w-20 h-20 rounded-xl shadow-md border-2 border-gray-200 cursor-pointer hover:scale-105 transition-all duration-200"
          style={{ backgroundColor: color.value }}
          title={`Click to copy ${getFormattedColorValue(color.value)}`}
          onClick={handleColorClick}
        />
        <button
          onClick={() => removeColor(color.id)}
          className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full hover:bg-red-600 transition-colors shadow-md opacity-0 group-hover:opacity-100"
          title="Remove color"
        >
          ✕
        </button>
      </div>
      
      {/* Toast notification */}
      {isToastVisible && (
        <Toast 
          position={toastPosition}
          isVisible={isToastVisible}
          onClose={hideToast}
        />
      )}
    </>
  );
}

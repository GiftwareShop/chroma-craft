// src/components/PaletteList.jsx
import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useClipboard } from '../hooks/useClipboard';
import { hexToRgb, rgbToHsl } from '../utils/colorUtils';
import Toast from './Toast';

export default function PaletteList() {
  const palettes = useAppStore((state) => state.palettes);
  const removePalette = useAppStore((state) => state.removePalette);
  const clearPalettes = useAppStore((state) => state.clearPalettes);
  const loadPalette = useAppStore((state) => state.loadPalette);
  const updatePaletteName = useAppStore((state) => state.updatePaletteName);
  const colorFormat = useAppStore((state) => state.colorFormat);
  
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [activeTab, setActiveTab] = useState('my-palettes'); // 'my-palettes' or 'schemes'
  const { copyToClipboard, toastPosition, isToastVisible, hideToast } = useClipboard();

  const handleStartEdit = (palette) => {
    setEditingId(palette.id);
    setEditName(palette.name);
  };

  const handleSaveEdit = () => {
    if (editName.trim() && editingId) {
      updatePaletteName(editingId, editName.trim());
      setEditingId(null);
      setEditName('');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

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

  const handleColorClick = (color, event) => {
    const formattedValue = getFormattedColorValue(color);
    copyToClipboard(formattedValue, colorFormat, event);
  };

  return (
    <div className="p-6 bg-white mb-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Palettes</h2>
        <div className="flex items-center gap-4">
          {/* Tab Switch */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('my-palettes')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                activeTab === 'my-palettes'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              My Palettes
            </button>
            <button
              onClick={() => setActiveTab('schemes')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                activeTab === 'schemes'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Schemes
            </button>
          </div>
          
          {/* Clear All Button */}
          {palettes.length > 0 && activeTab === 'my-palettes' && (
            <button
              onClick={clearPalettes}
              className="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium shadow-sm hover:shadow-md"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {activeTab === 'my-palettes' ? (
        // My Palettes Tab
        palettes.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-gray-400">📚</span>
            </div>
            <p className="text-gray-500 text-lg font-medium mb-2">No palettes yet</p>
            <p className="text-gray-400 text-sm">Save your color combinations to access them later!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {palettes.map((p) => (
              <div
                key={p.id}
                className="p-4 border border-gray-200 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex justify-between items-center mb-3">
                  {editingId === p.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={handleKeyPress}
                      onBlur={handleSaveEdit}
                      className="px-3 py-1 text-sm font-semibold text-gray-800 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      autoFocus
                    />
                  ) : (
                    <h3 
                      className="font-semibold text-gray-800 cursor-pointer hover:text-blue-600 transition-colors"
                      onClick={() => handleStartEdit(p)}
                      title="Click to edit name"
                    >
                      {p.name}
                    </h3>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => loadPalette(p.id)}
                      className="px-4 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium shadow-sm hover:shadow-md"
                      title="Load this palette"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => removePalette(p.id)}
                      className="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium shadow-sm hover:shadow-md"
                      title="Delete this palette"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="flex gap-2 mb-3">
                  {p.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-lg border-2 border-gray-200 shadow-sm cursor-pointer hover:scale-110 transition-all duration-200"
                      style={{ backgroundColor: color }}
                      title={`Click to copy ${getFormattedColorValue(color)}`}
                      onClick={(event) => handleColorClick(color, event)}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 font-medium">
                  Created {new Date(p.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )
      ) : (
        // Schemes Tab
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-gray-400">🎨</span>
          </div>
          <p className="text-gray-500 text-lg font-medium mb-2">Color Schemes</p>
          <p className="text-gray-400 text-sm">Pre-made color schemes coming soon!</p>
        </div>
      )}
      
      {/* Toast notification */}
      {isToastVisible && (
        <Toast 
          position={toastPosition}
          isVisible={isToastVisible}
          onClose={hideToast}
        />
      )}
    </div>
  );
}

// src/components/ColorList.jsx
import { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import ColorItem from './ColorItem';

export default function ColorList() {
  const colors = useAppStore((state) => state.colors);
  const clearColors = useAppStore((state) => state.clearColors);
  const savePalette = useAppStore((state) => state.savePalette);

  const [currentPaletteName, setCurrentPaletteName] = useState('My Palette');
  const [isEditingName, setIsEditingName] = useState(false);



  const handleDirectSave = () => {
    savePalette(currentPaletteName);
    generateNewPaletteName();
  };



  const handleClearColors = () => {
    clearColors();
    generateNewPaletteName();
  };

  const generateNewPaletteName = () => {
    const adjectives = ['Vibrant', 'Elegant', 'Bold', 'Soft', 'Bright', 'Deep', 'Warm', 'Cool', 'Modern', 'Classic', 'Fresh', 'Rich', 'Subtle', 'Dynamic', 'Harmonious'];
    const nouns = ['Palette', 'Collection', 'Scheme', 'Mix', 'Blend', 'Set', 'Group', 'Range', 'Series', 'Combo'];
    
    const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
    
    setCurrentPaletteName(`${randomAdjective} ${randomNoun}`);
  };

  const handleNameEdit = () => {
    setIsEditingName(true);
  };

  const handleNameSave = () => {
    if (currentPaletteName.trim()) {
      setIsEditingName(false);
    }
  };

  const handleNameCancel = () => {
    setIsEditingName(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNameSave();
    } else if (e.key === 'Escape') {
      handleNameCancel();
    }
  };

  return (
    <div className="p-6 bg-white mb-6 rounded-xl shadow-sm border border-gray-100">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Your Colors</h2>
        {colors.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={handleDirectSave}
              className="px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-sm hover:shadow-md"
              title="Save palette"
            >
              Save
            </button>
            <button
              onClick={handleClearColors}
              className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium shadow-sm hover:shadow-md"
            >
              Clear All
            </button>
          </div>
        )}
        
        {/* Editable Palette Name */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            {isEditingName ? (
              <input
                type="text"
                value={currentPaletteName}
                onChange={(e) => setCurrentPaletteName(e.target.value)}
                onKeyDown={handleKeyPress}
                onBlur={handleNameSave}
                className="w-full px-3 py-1 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                autoFocus
              />
            ) : (
              <span 
                className="w-full text-sm font-medium text-gray-800 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={handleNameEdit}
                title="Click to edit palette name"
              >
                {currentPaletteName}
              </span>
            )}
          </div>
        </div>
      </div>



      {colors.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-gray-400">🎨</span>
          </div>
          <p className="text-gray-500 text-lg font-medium mb-2">No colors yet</p>
          <p className="text-gray-400 text-sm">Add colors from the suggestions panel to get started!</p>
        </div>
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

// src/components/Toast.jsx
import { useState, useEffect } from 'react';

export default function Toast({ position, isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div 
      className="fixed z-50 pointer-events-none"
      style={{
        left: position.x - 30,
        top: position.y - 40,
      }}
    >
      <div className="bg-gray-800 text-white px-2 py-1 rounded text-xs font-medium shadow-lg animate-in fade-in duration-200">
        copied
      </div>
    </div>
  );
}

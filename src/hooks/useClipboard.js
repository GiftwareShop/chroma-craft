// src/hooks/useClipboard.js
import { useState } from 'react';

export function useClipboard() {
  const [toastPosition, setToastPosition] = useState({ x: 0, y: 0 });
  const [isToastVisible, setIsToastVisible] = useState(false);

  const showToast = (x, y) => {
    setToastPosition({ x, y });
    setIsToastVisible(true);
  };

  const hideToast = () => {
    setIsToastVisible(false);
  };

  const copyToClipboard = async (text, format = 'hex', event) => {
    try {
      await navigator.clipboard.writeText(text);
      if (event) {
        showToast(event.clientX, event.clientY);
      }
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      if (event) {
        showToast(event.clientX, event.clientY);
      }
    }
  };

  return {
    copyToClipboard,
    toastPosition,
    isToastVisible,
    hideToast
  };
}

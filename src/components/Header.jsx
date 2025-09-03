// src/components/Header.jsx
import { useState } from 'react';

export default function Header({ onToggleTheme }) {
  const [dark, setDark] = useState(false);

  const handleThemeToggle = () => {
    setDark(!dark);
    onToggleTheme(!dark);
  };

  return (
    <header className="flex justify-between items-center p-4 shadow-md bg-gray-100 dark:bg-gray-800">
      <h1 className="text-xl font-bold">ChromaCraft</h1>
      <button
        onClick={handleThemeToggle}
        className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
      >
        {dark ? '🌙 Dark' : '☀️ Light'}
      </button>
    </header>
  );
}

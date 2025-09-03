// src/App.jsx
import { useEffect, useState } from 'react';
import Home from './pages/Home';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-800 shadow flex-shrink-0">
        <h1 className="text-xl font-bold">ChromaCraft</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg"
        >
          {darkMode ? '🌙 Dark' : '☀️ Light'}
        </button>
      </header>
      <main className="flex-1 overflow-hidden">
        <Home />
      </main>
    </div>
  );
}

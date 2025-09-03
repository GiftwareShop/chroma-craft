// src/App.jsx
import { useEffect, useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onToggleTheme={setDarkMode} />
      <main className="flex-1">
        <Home />
      </main>
    </div>
  );
}

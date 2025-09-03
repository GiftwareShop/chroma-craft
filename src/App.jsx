// src/App.jsx
import Home from './pages/Home';

export default function App() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="flex justify-between items-center px-4 py-2 bg-gray-100 shadow flex-shrink-0">
        <h1 className="text-xl font-bold text-gray-800">ChromaCraft</h1>
      </header>
      <main className="flex-1 overflow-hidden">
        <Home />
      </main>
    </div>
  );
}

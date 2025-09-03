// src/App.jsx
import Home from './pages/Home';

export default function App() {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
      <header className="flex justify-center items-center px-6 py-4 bg-white shadow-lg border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ChromaCraft
          </h1>
        </div>
      </header>
      <main className="flex-1 overflow-hidden">
        <Home />
      </main>
    </div>
  );
}

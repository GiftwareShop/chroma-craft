// src/pages/Home.jsx
import ColorList from '../components/ColorList';
import PaletteList from '../components/PaletteList';
import ColorMatcher from '../components/ColorMatcher';

export default function Home() {
  return (
    <div className="h-[calc(100vh-60px)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 p-6 h-full">
        <div className="lg:col-span-1 xl:col-span-1 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg">
          <ColorMatcher />
        </div>
        <div className="lg:col-span-1 xl:col-span-1 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg">
          <ColorList />
        </div>
        <div className="lg:col-span-1 xl:col-span-1 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg">
          <PaletteList />
        </div>
      </div>
    </div>
  );
}

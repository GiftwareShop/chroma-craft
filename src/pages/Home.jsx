// src/pages/Home.jsx
import ColorPicker from '../components/ColorPicker';
import ColorList from '../components/ColorList';
import PaletteList from '../components/PaletteList';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
      <div className="lg:col-span-1 xl:col-span-1">
        <ColorPicker />
      </div>
      <div className="lg:col-span-1 xl:col-span-1">
        <ColorList />
      </div>
      <div className="lg:col-span-2 xl:col-span-1">
        <PaletteList />
      </div>
    </div>
  );
}

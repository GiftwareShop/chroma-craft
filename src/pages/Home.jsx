// src/pages/Home.jsx
import ColorPicker from '../components/ColorPicker';
import PaletteList from '../components/PaletteList';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      <ColorPicker />
      <PaletteList />
    </div>
  );
}

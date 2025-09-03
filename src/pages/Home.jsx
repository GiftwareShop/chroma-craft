// src/pages/Home.jsx
import ColorPicker from '../components/ColorPicker';
import ColorList from '../components/ColorList';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      <ColorPicker />
      <ColorList />
    </div>
  );
}


import React, { useState } from 'react';

const IMAGES = [
  'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=400',
  'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=400',
  'https://images.unsplash.com/photo-1506318137071-a8e063b4b477?q=80&w=400',
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=400',
  'https://images.unsplash.com/photo-1464802686167-b939a67a06a1?q=80&w=400',
  'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=400',
];

const Photos: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col p-8 overflow-hidden">
      <header className="mb-8 flex justify-between items-center">
        <h1 className="text-sm uppercase tracking-[0.4em] opacity-30 font-light">Library</h1>
        <div className="flex gap-6 text-[10px] opacity-20 uppercase tracking-widest">
          <button className="hover:opacity-100 transition-opacity">Import</button>
          <button className="hover:opacity-100 transition-opacity">Select</button>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-4 flex-1 overflow-y-auto pr-2">
        {IMAGES.map((img, i) => (
          <div 
            key={i} 
            onClick={() => setSelected(img)}
            className="aspect-square rounded-2xl overflow-hidden cursor-pointer hover:scale-95 transition-all duration-500 border border-white/5"
          >
            <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Gallery" />
          </div>
        ))}
      </div>

      {selected && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-20 animate-in fade-in duration-300"
          onClick={() => setSelected(null)}
        >
          <img src={selected.replace('w=400', 'w=2000')} className="max-w-full max-h-full rounded-2xl shadow-2xl" alt="Preview" />
          <button className="absolute top-10 right-10 text-4xl opacity-40 hover:opacity-100">×</button>
        </div>
      )}
    </div>
  );
};

export default Photos;

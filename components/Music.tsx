
import React, { useState } from 'react';

const Music: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="h-full bg-[#0a0a0a] text-white flex flex-col p-12 items-center justify-center font-light">
      <div className="w-64 h-64 rounded-[40px] overflow-hidden shadow-2xl mb-12 border border-white/10 group relative">
        <img 
          src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=600" 
          className={`w-full h-full object-cover transition-all duration-1000 ${isPlaying ? 'scale-110' : 'scale-100 grayscale'}`} 
          alt="Cover" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
      </div>
      
      <div className="text-center mb-12">
        <h2 className="text-2xl tracking-tight mb-2">Lunar Echoes</h2>
        <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 font-medium">Soundscape Collective</p>
      </div>

      <div className="w-full max-w-sm mb-12">
        <div className="h-1 bg-white/5 rounded-full relative overflow-hidden">
          <div className={`h-full bg-white/40 transition-all duration-1000 ${isPlaying ? 'w-[40%]' : 'w-0'}`}></div>
        </div>
        <div className="flex justify-between mt-4 text-[9px] opacity-20 uppercase tracking-widest">
          <span>1:42</span>
          <span>4:20</span>
        </div>
      </div>

      <div className="flex items-center gap-12">
        <button className="text-xl opacity-40 hover:opacity-100 transition-opacity">⏮</button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-20 h-20 rounded-full glass flex items-center justify-center text-3xl hover:bg-white/10 hover:scale-110 transition-all border border-white/10"
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button className="text-xl opacity-40 hover:opacity-100 transition-opacity">⏭</button>
      </div>

      <div className="mt-16 opacity-10 text-[8px] uppercase tracking-[0.8em]">High Res Audio Link Established</div>
    </div>
  );
};

export default Music;

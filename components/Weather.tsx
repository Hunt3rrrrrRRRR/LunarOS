
import React from 'react';

const Weather: React.FC = () => {
  return (
    <div className="h-full bg-gradient-to-b from-[#0a0a0a] to-[#121222] text-white p-12 flex flex-col items-center justify-center font-light">
      <div className="text-center mb-16">
        <p className="text-[10px] uppercase tracking-[0.6em] opacity-30 mb-4">Location: Lunar Base</p>
        <div className="flex items-center gap-6 justify-center">
          <span className="text-8xl">☁️</span>
          <div>
            <h1 className="text-7xl tracking-tighter">18°</h1>
            <p className="text-sm opacity-40 uppercase tracking-widest">Mostly Cloudy</p>
          </div>
        </div>
      </div>
      <div className="w-full max-w-lg grid grid-cols-5 gap-4">
        {[
          { day: 'Mon', icon: '☀️', temp: '22°' },
          { day: 'Tue', icon: '☁️', temp: '18°' },
          { day: 'Wed', icon: '🌧️', temp: '14°' },
          { day: 'Thu', icon: '⛅', temp: '19°' },
          { day: 'Fri', icon: '☀️', temp: '24°' }
        ].map(item => (
          <div key={item.day} className="glass p-6 rounded-3xl flex flex-col items-center gap-4 border border-white/5 hover:bg-white/5 transition-all group">
            <span className="text-[10px] uppercase tracking-widest opacity-30 group-hover:opacity-100">{item.day}</span>
            <span className="text-2xl">{item.icon}</span>
            <span className="text-sm opacity-60 font-semibold">{item.temp}</span>
          </div>
        ))}
      </div>
      <div className="mt-16 text-center opacity-20 text-[8px] uppercase tracking-[0.4em]">
        Updated 2 minutes ago • Powered by Lunar Met
      </div>
    </div>
  );
};

export default Weather;


import React from 'react';

const Calendar: React.FC = () => {
  const date = new Date();
  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();
  const daysInMonth = new Date(year, date.getMonth() + 1, 0).getDate();
  const startDay = new Date(year, date.getMonth(), 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const padding = Array.from({ length: startDay }, (_, i) => null);

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col p-12 font-light">
      <header className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl tracking-tight">{month}</h1>
          <p className="text-[10px] uppercase tracking-[0.4em] opacity-30">{year}</p>
        </div>
        <div className="flex gap-4 opacity-40 text-xs">
          <span>Prev</span>
          <span>Next</span>
        </div>
      </header>
      <div className="grid grid-cols-7 gap-y-8 text-center text-[10px] uppercase tracking-widest opacity-20 mb-6">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-6 flex-1 text-sm">
        {padding.map((_, i) => <div key={`p-${i}`} />)}
        {days.map(d => (
          <div key={d} className={`flex items-center justify-center h-12 rounded-full relative transition-all cursor-default ${d === date.getDate() ? 'bg-white text-black font-semibold' : 'hover:bg-white/5'}`}>
            {d}
            {d === 15 && <div className="absolute -bottom-1 w-1 h-1 bg-blue-500 rounded-full"></div>}
          </div>
        ))}
      </div>
      <div className="mt-8 pt-8 border-t border-white/5">
        <h3 className="text-[10px] uppercase tracking-widest opacity-20 mb-4">Upcoming</h3>
        <div className="flex items-center gap-4 opacity-60">
          <div className="w-1 h-10 bg-blue-500 rounded-full"></div>
          <div>
            <p className="text-sm">Design Sync</p>
            <p className="text-[9px] uppercase tracking-widest opacity-50">14:00 - 15:00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;

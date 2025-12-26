
import React, { useState } from 'react';

interface QuickSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuickSettings: React.FC<QuickSettingsProps> = ({ isOpen, onClose }) => {
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);
  const [airplane, setAirplane] = useState(false);
  const [brightness, setBrightness] = useState(80);
  const [volume, setVolume] = useState(65);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed bottom-[52px] right-2 w-[360px] glass-dark rounded-2xl shadow-2xl z-[10001] p-6 flex flex-col gap-6 animate-in slide-in-from-bottom-6 fade-in duration-300 border border-white/10"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Toggles Grid */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { id: 'wifi', label: 'Wi-Fi', icon: '📶', state: wifi, setter: setWifi },
          { id: 'bt', label: 'Bluetooth', icon: '🔹', state: bluetooth, setter: setBluetooth },
          { id: 'air', label: 'Airplane', icon: '✈️', state: airplane, setter: setAirplane },
          { id: 'focus', label: 'Focus', icon: '🌙', state: false, setter: () => {} },
          { id: 'night', label: 'Night', icon: '🔦', state: false, setter: () => {} },
          { id: 'saver', label: 'Battery', icon: '🔋', state: false, setter: () => {} },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => item.setter(!item.state)}
            className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl transition-all ${
              item.state ? 'bg-blue-500/80 text-white' : 'bg-white/5 opacity-60 hover:opacity-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[9px] uppercase tracking-widest font-medium text-center">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="space-y-4 px-1">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-lg opacity-40">🔆</span>
            <div className="flex-1 relative h-1.5 bg-white/10 rounded-full group cursor-pointer overflow-hidden">
              <input 
                type="range" 
                value={brightness} 
                onChange={(e) => setBrightness(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div 
                className="absolute h-full bg-blue-500/80 rounded-full transition-all" 
                style={{ width: `${brightness}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-lg opacity-40">🔊</span>
            <div className="flex-1 relative h-1.5 bg-white/10 rounded-full group cursor-pointer overflow-hidden">
              <input 
                type="range" 
                value={volume} 
                onChange={(e) => setVolume(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div 
                className="absolute h-full bg-blue-500/80 rounded-full transition-all" 
                style={{ width: `${volume}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-4 border-t border-white/5 flex justify-between items-center px-1">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
          <span className="text-[10px] font-medium opacity-60">🔋 92% • Balanced Mode</span>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-white/10 rounded-full transition-all opacity-40 hover:opacity-100">⚙️</button>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all opacity-40 hover:opacity-100">⏻</button>
        </div>
      </div>
    </div>
  );
};

export default QuickSettings;

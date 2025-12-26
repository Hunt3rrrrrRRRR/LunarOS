
import React from 'react';

const APPS = [
  { id: 'android-link', name: 'Android Link', icon: '📱', category: 'Connectivity', desc: 'Deep bridge to your mobile workspace.' },
  { id: 'copilot', name: 'Lunar AI', icon: '✦', category: 'Intelligence', desc: 'Neural assistant for advanced workflow.' },
  { id: 'browser', name: 'Web Engine', icon: '🌐', category: 'Navigation', desc: 'Secure, minimalist web browsing.' },
  { id: 'files', name: 'Files', icon: '📁', category: 'System', desc: 'Unified storage and asset management.' },
  { id: 'notepad', name: 'Notepad+', icon: '📝', category: 'Productivity', desc: 'Plain-text drafting with auto-save.' },
  { id: 'terminal', name: 'Core Shell', icon: '💻', category: 'Dev Tools', desc: 'Direct kernel command line interface.' },
  { id: 'paint', name: 'Studio Draw', icon: '🎨', category: 'Creative', desc: 'Precision digital canvas for quick ideation.' },
  { id: 'task-manager', name: 'Task Master', icon: '📊', category: 'System', desc: 'Real-time performance and node tracking.' },
  { id: 'calculator', name: 'Math Pro', icon: '🧮', category: 'Tools', desc: 'High-precision computational tool.' },
  { id: 'calendar', name: 'Schedule', icon: '📅', category: 'Planning', desc: 'Dynamic temporal event management.' },
  { id: 'weather', name: 'Sky Watch', icon: '☁️', category: 'Atmosphere', desc: 'Real-time planetary climate data.' },
  { id: 'photos', name: 'Gallery', icon: '🖼️', category: 'Media', desc: 'Immersive visual asset experience.' },
  { id: 'music', name: 'Audio Link', icon: '🎵', category: 'Media', desc: 'Lossless sonic playback environment.' },
];

const Store: React.FC<{ onInstall: (id: string) => void }> = ({ onInstall }) => {
  return (
    <div className="flex h-full bg-[#050505] text-white font-light">
      <div className="w-64 border-r border-white/5 p-10 space-y-12">
        <div className="space-y-6">
          <h2 className="text-[10px] uppercase tracking-[0.4em] opacity-30">Marketplace</h2>
          <nav className="flex flex-col gap-6 text-xs opacity-40">
            <button className="text-left hover:opacity-100 transition-opacity text-white">Recommended</button>
            <button className="text-left hover:opacity-100 transition-opacity">Application Library</button>
            <button className="text-left hover:opacity-100 transition-opacity">Interface Themes</button>
            <button className="text-left hover:opacity-100 transition-opacity">System Updates</button>
          </nav>
        </div>
      </div>
      <div className="flex-1 p-16 overflow-y-auto">
        <header className="mb-16">
          <h1 className="text-4xl font-light tracking-tight mb-2">Lunar Ecosystem</h1>
          <p className="text-sm opacity-30">Download and manage your modular applications.</p>
        </header>
        <div className="grid grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
          {APPS.map(app => (
            <div key={app.id} className="glass p-8 rounded-[40px] border border-white/5 hover:border-white/10 transition-all group flex flex-col items-center text-center">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl">{app.icon}</div>
              <h3 className="text-base font-medium mb-1">{app.name}</h3>
              <p className="text-[9px] opacity-20 uppercase tracking-[0.3em] mb-4">{app.category}</p>
              <p className="text-xs opacity-30 line-clamp-2 mb-8 h-10 leading-relaxed">{app.desc}</p>
              <button 
                onClick={() => onInstall(app.id)}
                className="w-full py-3 bg-white/5 hover:bg-white text-white hover:text-black rounded-2xl text-[9px] uppercase tracking-widest transition-all font-semibold"
              >
                Launch Module
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Store;

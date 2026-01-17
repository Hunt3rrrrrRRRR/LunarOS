
import React, { useState } from 'react';
import { UserProfile } from '../types';
import Logo from './Logo';

interface StartMenuProps {
  isOpen: boolean;
  onAppClick: (appName: string) => void;
  user: UserProfile;
}

const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onAppClick, user }) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const apps = [
    { name: 'Android', icon: '📱', id: 'android-link' },
    { name: 'Lunar AI', icon: '✦', id: 'copilot' },
    { name: 'Browser', icon: '🌐', id: 'browser' },
    { name: 'Files', icon: '📁', id: 'files' },
    { name: 'Notes', icon: '📝', id: 'notepad' },
    { name: 'Shell', icon: '💻', id: 'terminal' },
    { name: 'Draw', icon: '🎨', id: 'paint' },
    { name: 'System', icon: '📊', id: 'task-manager' },
    { name: 'Gallery', icon: '🖼️', id: 'photos' },
    { name: 'Audio', icon: '🎵', id: 'music' },
    { name: 'Store', icon: '🛍️', id: 'store' },
    { name: 'Prefs', icon: '⚙️', id: 'settings' },
  ];

  const filteredApps = apps.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isSearching = searchQuery.length > 0;

  return (
    <div 
      className="fixed bottom-[52px] left-1/2 -translate-x-1/2 w-[520px] glass-dark rounded-2xl shadow-2xl z-[9999] p-8 flex flex-col text-white animate-in slide-in-from-bottom-6 fade-in duration-300 max-h-[75vh] overflow-hidden border border-white/10"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Search Area */}
      <div className="mb-8 group">
        <div className="bg-white/5 border border-white/5 group-hover:border-white/10 transition-all rounded-full px-6 py-2.5 flex items-center gap-3">
          <span className="opacity-40 text-sm">🔍</span>
          <input 
            type="text" 
            placeholder="Search for apps, settings, and files" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm font-light flex-1 placeholder:opacity-20"
            autoFocus
          />
          {isSearching && (
            <button 
              onClick={() => setSearchQuery('')}
              className="opacity-40 hover:opacity-100 transition-opacity text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-30">
            {isSearching ? 'Search Results' : 'Pinned'}
          </h2>
          {!isSearching && (
            <button className="text-[10px] glass px-3 py-1 rounded-md opacity-40 hover:opacity-100 transition-opacity">
              All Apps ❯
            </button>
          )}
        </div>

        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-6 gap-y-6 gap-x-2">
            {filteredApps.map(app => (
              <button 
                key={app.id} 
                onClick={() => {
                  onAppClick(app.id);
                  setSearchQuery('');
                }}
                className="flex flex-col items-center gap-2 p-2 rounded-xl hover:bg-white/5 transition-all group"
              >
                <div className="text-3xl group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">{app.icon}</div>
                <span className="text-[10px] font-light opacity-50 group-hover:opacity-100 transition-opacity text-center w-full truncate">{app.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 opacity-20">
            <span className="text-4xl mb-2">🔍</span>
            <p className="text-[10px] uppercase tracking-widest">No matching apps found</p>
          </div>
        )}

        {!isSearching && (
          <div className="mt-10 mb-6 px-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-30">Recommended</h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
                <span className="text-xl">📄</span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-medium opacity-80">Portfolio_Draft.pdf</span>
                  <span className="text-[9px] opacity-20">2h ago</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
                <span className="text-xl">🖼️</span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-medium opacity-80">Studio_Snapshot.png</span>
                  <span className="text-[9px] opacity-20">Yesterday</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Bottom User Area */}
      <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center px-2">
        <div className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-xl transition-all cursor-pointer">
          <img src={user.avatar} className="w-8 h-8 rounded-lg border border-white/10" alt="User" />
          <span className="text-xs font-light tracking-tight">{user.name}</span>
        </div>
        <button className="p-2 hover:bg-white/10 rounded-full transition-all group active:scale-90">
          <span className="text-lg opacity-30 group-hover:opacity-100 transition-opacity">⏻</span>
        </button>
      </div>
    </div>
  );
};

export default StartMenu;

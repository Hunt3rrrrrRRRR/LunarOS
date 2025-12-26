
import React, { useState } from 'react';
import { FileItem } from '../types';

const INITIAL_FILES: FileItem[] = [
  { name: 'Documents', type: 'folder', size: '-', date: 'Oct 25', icon: '📁' },
  { name: 'Downloads', type: 'folder', size: '-', date: 'Nov 01', icon: '📥' },
  { name: 'System', type: 'folder', size: '-', date: 'Sep 10', icon: '⚙️' },
  { name: 'Portfolio.pdf', type: 'file', size: '2.4 MB', date: 'Dec 12', icon: '📄' },
  { name: 'Studio_Shot.raw', type: 'file', size: '42 MB', date: 'Dec 15', icon: '📷' },
];

const Files: React.FC<{ isGoogleConnected: boolean }> = ({ isGoogleConnected }) => {
  const [currentPath, setCurrentPath] = useState('Home');
  const [files, setFiles] = useState(INITIAL_FILES);

  const handleOpenFolder = (name: string) => {
    setCurrentPath(`Home > ${name}`);
    // Simulate empty folders for now
    setFiles([]);
  };

  const handleReset = () => {
    setCurrentPath('Home');
    setFiles(INITIAL_FILES);
  };

  return (
    <div className="flex h-full bg-[#050505] font-light text-white">
      <div className="w-56 border-r border-white/5 p-8 space-y-12">
        <div className="space-y-6">
          <p className="text-[10px] uppercase tracking-[0.3em] opacity-30">Library</p>
          <nav className="flex flex-col gap-4 text-xs opacity-50">
            <button onClick={handleReset} className={`text-left hover:opacity-100 ${currentPath === 'Home' ? 'text-white opacity-100' : ''}`}>Recent</button>
            <button className="text-left hover:opacity-100">Favorites</button>
            <button className="text-left hover:opacity-100">Devices</button>
          </nav>
        </div>
        <div className="space-y-6">
          <p className="text-[10px] uppercase tracking-[0.3em] opacity-30">Network</p>
          <nav className="flex flex-col gap-4 text-xs opacity-50">
            <button className="text-left hover:opacity-100">Local Drive</button>
            {isGoogleConnected && <button className="text-left text-blue-400 opacity-80 hover:opacity-100">Lunar Cloud</button>}
          </nav>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest opacity-40">
            <span className="cursor-pointer hover:opacity-100" onClick={handleReset}>LUNAR</span>
            <span>/</span>
            <span>{currentPath}</span>
          </div>
          <div className="flex gap-4 opacity-40">
            <span className="text-sm">▦</span>
            <span className="text-sm">≣</span>
          </div>
        </div>

        <div className="flex-1 p-10 overflow-auto">
          {files.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-20">
              <span className="text-4xl mb-4">∅</span>
              <p className="text-[10px] uppercase tracking-widest">Directory Empty</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 divide-y divide-white/5">
              {files.map((file, i) => (
                <div 
                  key={i} 
                  onDoubleClick={() => file.type === 'folder' && handleOpenFolder(file.name)}
                  className="flex items-center justify-between py-5 group hover:bg-white/[0.02] -mx-4 px-8 transition-colors cursor-default"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-2xl opacity-60 group-hover:opacity-100 transition-opacity">{file.icon}</span>
                    <span className="text-sm opacity-60 group-hover:opacity-100">{file.name}</span>
                  </div>
                  <div className="flex gap-12 text-[10px] opacity-20 uppercase tracking-widest">
                    <span>{file.date}</span>
                    <span className="w-20 text-right">{file.size}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Files;


import React, { useState, useEffect } from 'react';

const Notepad: React.FC = () => {
  const [content, setContent] = useState(() => {
    return localStorage.getItem('lunar-notepad-content') || 'Draft your thoughts here...';
  });

  useEffect(() => {
    localStorage.setItem('lunar-notepad-content', content);
  }, [content]);

  return (
    <div className="flex flex-col h-full bg-[#050505] text-white font-light">
      <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-30">
        <div className="flex gap-6">
          <button className="hover:opacity-100 transition-opacity">File</button>
          <button className="hover:opacity-100 transition-opacity">Edit</button>
          <button className="hover:opacity-100 transition-opacity">Format</button>
        </div>
        <span>UTF-8</span>
      </div>
      <textarea
        className="flex-1 bg-transparent p-10 outline-none resize-none font-mono text-sm leading-relaxed opacity-60 focus:opacity-100 transition-opacity"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        spellCheck={false}
      />
      <div className="px-6 py-2 border-t border-white/5 text-[9px] opacity-20 uppercase tracking-widest text-right">
        Ln 1, Col 1 • 100%
      </div>
    </div>
  );
};

export default Notepad;

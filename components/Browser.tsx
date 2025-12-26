
import React, { useState } from 'react';

const Browser: React.FC<{ isGoogleConnected: boolean }> = ({ isGoogleConnected }) => {
  const [url, setUrl] = useState('');
  const [view, setView] = useState('home');
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setQuery(url);
    setView('results');
  };

  const handleReset = () => {
    setUrl('');
    setView('home');
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] text-white font-light">
      <div className="p-5 flex items-center gap-4 border-b border-white/5">
        <div className="flex gap-4 opacity-30 mr-4">
          <button onClick={handleReset}>⟵</button>
          <button disabled>⟶</button>
          <button onClick={handleReset}>⟳</button>
        </div>
        <div className="flex-1 glass rounded-2xl px-6 py-2.5 flex items-center border border-white/5 focus-within:border-white/20 transition-all">
          <input 
            type="text" 
            placeholder="Search the lunar web..."
            value={url} 
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
            className="flex-1 bg-transparent outline-none text-sm font-light text-white/60 focus:text-white"
          />
        </div>
        {isGoogleConnected && <div className="w-8 h-8 rounded-xl bg-white/5 text-white flex items-center justify-center text-xs font-bold border border-white/10">G</div>}
      </div>

      <div className="flex-1 overflow-auto bg-[#080808]">
        {view === 'home' ? (
          <div className="h-full flex flex-col items-center justify-center p-12">
            <div className="text-[10px] uppercase tracking-[0.6em] opacity-20 mb-8">Navigation Engine</div>
            <h1 className="text-6xl font-light tracking-tighter mb-12 opacity-80">Lunar Search</h1>
            <div className="w-full max-w-xl relative group">
              <input 
                type="text" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
                className="w-full bg-white/5 border border-white/5 rounded-3xl py-4 px-8 text-center text-xl font-light outline-none focus:bg-white/10 focus:border-white/10 transition-all"
                autoFocus
              />
              <div className="absolute inset-x-0 -bottom-12 flex justify-center gap-6 text-[10px] uppercase tracking-[0.2em] opacity-20">
                <span>Fast</span>
                <span>•</span>
                <span>Private</span>
                <span>•</span>
                <span>Secure</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-3xl mx-auto py-16 px-12 space-y-16 animate-in fade-in duration-700">
            <div className="opacity-30 text-[10px] uppercase tracking-widest border-b border-white/5 pb-4">
              Showing results for: <span className="text-white opacity-100">{query}</span>
            </div>
            {[
              { title: `${query} | Official Website`, link: `https://${query.toLowerCase().replace(/\s/g, '')}.com`, desc: 'Explore the definitive source for information regarding this topic. Join thousands of daily visitors.' },
              { title: `Understanding ${query} in Lunar OS`, link: 'https://docs.lunar.io/topics', desc: 'A deep dive into how our ecosystem handles this specific request with extreme efficiency.' },
              { title: `Recent updates on ${query}`, link: 'https://news.lunar.io/latest', desc: 'Stay updated with the latest news and breakthroughs as they happen in real-time.' },
            ].map((res, i) => (
              <div key={i} className="group cursor-pointer">
                <span className="text-[10px] tracking-widest text-white/20 block mb-1">{res.link}</span>
                <h3 className="text-xl font-light text-blue-400/80 group-hover:text-blue-400 group-hover:underline mb-2 transition-all">{res.title}</h3>
                <p className="text-sm font-light text-white/40 leading-relaxed max-w-2xl">{res.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Browser;

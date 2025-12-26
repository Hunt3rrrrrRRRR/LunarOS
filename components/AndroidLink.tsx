
import React, { useState } from 'react';

const AndroidLink: React.FC = () => {
  const [tab, setTab] = useState<'screen' | 'activity'>('screen');

  return (
    <div className="flex h-full bg-[#0a0a0a] font-light">
      <div className="w-48 border-r border-white/5 p-8 flex flex-col gap-12">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-28 glass rounded-xl flex items-center justify-center">
            <div className="w-1 h-1 bg-white/20 rounded-full absolute top-2"></div>
            <span className="text-2xl opacity-20">📱</span>
          </div>
          <div className="text-center">
            <p className="text-sm">Pixel 8</p>
            <p className="text-[10px] text-green-500 opacity-80 uppercase tracking-widest">Linked</p>
          </div>
        </div>

        <nav className="flex flex-col gap-4 text-xs opacity-40">
          <button onClick={() => setTab('screen')} className={`text-left hover:opacity-100 ${tab === 'screen' ? 'opacity-100' : ''}`}>Screen View</button>
          <button onClick={() => setTab('activity')} className={`text-left hover:opacity-100 ${tab === 'activity' ? 'opacity-100' : ''}`}>Recent Activity</button>
          <button className="text-left hover:opacity-100">Gallery</button>
        </nav>
      </div>

      <div className="flex-1 p-12 flex items-center justify-center overflow-auto">
        {tab === 'screen' ? (
          <div className="w-64 h-[500px] glass rounded-[40px] p-2 relative shadow-2xl overflow-hidden group">
            <div className="w-full h-full rounded-[32px] overflow-hidden bg-[#111]">
              <img src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="Phone" />
              <div className="absolute top-8 left-0 right-0 px-8 flex justify-between text-[10px] font-bold opacity-80">
                <span>12:45</span>
                <span>82%</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-lg space-y-4">
            <h2 className="text-[10px] uppercase tracking-widest opacity-30 mb-8">Unread Notifications</h2>
            {[1, 2].map(n => (
              <div key={n} className="p-4 glass rounded-2xl flex items-start gap-4 hover:bg-white/[0.03] transition-colors cursor-default">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">💬</div>
                <div>
                  <p className="text-xs font-semibold opacity-80">Message from Sarah</p>
                  <p className="text-xs opacity-40">"Are we still on for the design review tomorrow?"</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AndroidLink;

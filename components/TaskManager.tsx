
import React, { useState, useEffect } from 'react';

const TaskManager: React.FC = () => {
  const [cpu, setCpu] = useState(12);
  const [ram, setRam] = useState(4.2);
  const [processes, setProcesses] = useState([
    { name: 'System Core', cpu: 2, ram: 140, state: 'Running' },
    { name: 'Lunar UI', cpu: 5, ram: 420, state: 'Running' },
    { name: 'Android Bridge', cpu: 1, ram: 85, state: 'Idle' },
    { name: 'Gemini Neural', cpu: 0, ram: 1200, state: 'Suspended' },
    { name: 'Network Stack', cpu: 0.5, ram: 30, state: 'Running' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.floor(Math.random() * 20) + 5);
      setRam(parseFloat((4 + Math.random() * 0.5).toFixed(1)));
      setProcesses(prev => prev.map(p => ({
        ...p,
        cpu: p.state === 'Running' ? parseFloat((Math.random() * 5).toFixed(1)) : 0
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full bg-[#050505] p-8 font-light text-white flex flex-col gap-10">
      <div className="grid grid-cols-2 gap-6">
        <div className="glass p-8 rounded-[32px] border border-white/5">
          <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 mb-2">CPU Utilization</p>
          <div className="flex items-end gap-4">
            <span className="text-4xl tracking-tighter font-light">{cpu}%</span>
            <div className="flex-1 h-1 bg-white/5 rounded-full relative overflow-hidden mb-2">
              <div className="h-full bg-blue-500/60 transition-all duration-1000" style={{ width: `${cpu}%` }}></div>
            </div>
          </div>
        </div>
        <div className="glass p-8 rounded-[32px] border border-white/5">
          <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 mb-2">Memory Usage</p>
          <div className="flex items-end gap-4">
            <span className="text-4xl tracking-tighter font-light">{ram}GB</span>
            <div className="flex-1 h-1 bg-white/5 rounded-full relative overflow-hidden mb-2">
              <div className="h-full bg-purple-500/60 transition-all duration-1000" style={{ width: `${(ram / 16) * 100}%` }}></div>
            </div>
          </div>
          <p className="text-[8px] opacity-10 uppercase tracking-widest mt-2">16GB Physical Total</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 px-2">Active Nodes</p>
        <div className="grid grid-cols-1 divide-y divide-white/5 border-t border-white/5">
          {processes.map((p, i) => (
            <div key={i} className="flex items-center justify-between py-5 px-2 hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-1.5 h-1.5 rounded-full ${p.state === 'Running' ? 'bg-green-500/40' : 'bg-orange-500/20'}`}></div>
                <span className="text-sm opacity-80">{p.name}</span>
              </div>
              <div className="flex gap-12 text-[10px] opacity-30 uppercase tracking-widest">
                <span className="w-16">{p.cpu}% CPU</span>
                <span className="w-16">{p.ram}MB</span>
                <span className="w-20 text-right">{p.state}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskManager;

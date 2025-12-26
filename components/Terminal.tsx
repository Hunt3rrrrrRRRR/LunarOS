
import React, { useState, useRef, useEffect } from 'react';

const Terminal: React.FC = () => {
  const [history, setHistory] = useState<string[]>(['Lunar OS Shell v1.2', 'Type "help" to see available commands.', '']);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, `lunar@user:~$ ${cmd}`];

    switch (trimmed) {
      case 'help':
        newHistory.push('Available commands: help, clear, ls, date, echo [msg], system, whoami');
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'ls':
        newHistory.push('documents/  downloads/  system/  lunar_core.sys  config.ini');
        break;
      case 'date':
        newHistory.push(new Date().toString());
        break;
      case 'whoami':
        newHistory.push('lunar_explorer_01');
        break;
      case 'system':
        newHistory.push('Lunar OS v1.2 (Kernel 5.15.0-lunar)');
        newHistory.push('Uptime: 2 days, 4 hours, 12 minutes');
        break;
      default:
        if (trimmed.startsWith('echo ')) {
          newHistory.push(cmd.substring(5));
        } else if (trimmed === '') {
          // Do nothing
        } else {
          newHistory.push(`Command not found: ${trimmed}`);
        }
    }
    setHistory([...newHistory, '']);
  };

  return (
    <div className="h-full bg-black text-[#00ff41] font-mono p-6 overflow-y-auto text-sm">
      <div className="space-y-1">
        {history.map((line, i) => (
          <div key={i} className="min-h-[1.2rem]">{line}</div>
        ))}
        <div className="flex gap-2">
          <span className="text-white opacity-40">lunar@user:~$</span>
          <input 
            type="text" 
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleCommand(input);
                setInput('');
              }
            }}
            className="flex-1 bg-transparent border-none outline-none text-[#00ff41]"
          />
        </div>
      </div>
      <div ref={bottomRef} />
    </div>
  );
};

export default Terminal;

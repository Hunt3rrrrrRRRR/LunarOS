
import React, { useState } from 'react';

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleInput = (val: string) => {
    if (display === '0' && !isNaN(Number(val))) {
      setDisplay(val);
    } else {
      setDisplay(prev => prev + val);
    }
  };

  const calculate = () => {
    try {
      // Simple eval for demo purposes
      const result = eval(display);
      setEquation(display + ' =');
      setDisplay(String(result));
    } catch {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const btns = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+'];

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col p-8 font-light">
      <div className="flex-1 flex flex-col justify-end items-end mb-8 px-4">
        <div className="text-xs opacity-30 uppercase tracking-widest mb-1">{equation}</div>
        <div className="text-5xl tracking-tighter overflow-hidden whitespace-nowrap">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        <button onClick={clear} className="col-span-4 p-4 glass rounded-xl text-[10px] uppercase tracking-widest mb-2 hover:bg-white/5 transition-colors">Clear Engine</button>
        {btns.map(btn => (
          <button 
            key={btn}
            onClick={() => btn === '=' ? calculate() : handleInput(btn)}
            className={`p-6 rounded-2xl transition-all ${btn === '=' ? 'bg-white text-black' : 'glass hover:bg-white/10'} text-sm font-medium`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;

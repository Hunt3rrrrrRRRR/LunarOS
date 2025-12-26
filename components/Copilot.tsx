
import React, { useState, useRef, useEffect } from 'react';
import { askGemini } from '../services/geminiService';
import Logo from './Logo';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const Copilot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Systems online. I am Lunar Intelligence. How can I optimize your experience today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    
    setIsTyping(true);
    const botResponse = await askGemini(userText);
    setIsTyping(false);
    
    setMessages(prev => [...prev, { role: 'bot', text: botResponse || "Communication error. Re-linking..." }]);
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] text-white font-light">
      <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
            <Logo size={22} color="white" />
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.4em] opacity-40">Lunar AI</h2>
            <p className="text-[9px] text-green-500/60 uppercase tracking-widest">Neural Link Active</p>
          </div>
        </div>
        <button className="opacity-20 hover:opacity-100 transition-opacity text-[10px] uppercase tracking-widest">History</button>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
            <div className={`max-w-[80%] px-6 py-4 rounded-[24px] text-sm leading-relaxed ${
              m.role === 'user' 
                ? 'bg-white/10 border border-white/10 text-white font-light' 
                : 'bg-white/[0.03] text-white/60 border border-white/[0.02]'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-in fade-in duration-300">
            <div className="bg-white/5 px-6 py-4 rounded-[24px] flex gap-2 items-center border border-white/[0.02]">
              <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-duration:1s]" />
              <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-duration:1s] [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-duration:1s] [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-8">
        <div className="relative group glass bg-white/[0.02] rounded-[32px] border border-white/5 overflow-hidden transition-all duration-500 focus-within:border-white/20">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="Type your command..."
            className="w-full bg-transparent p-6 pr-16 text-sm font-light text-white outline-none resize-none h-24 placeholder:opacity-20"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="absolute bottom-6 right-6 p-3 bg-white text-black rounded-2xl hover:scale-110 active:scale-95 transition-all disabled:opacity-10 disabled:scale-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
          </button>
        </div>
        <div className="flex justify-center gap-6 mt-4 opacity-10 uppercase tracking-[0.4em] text-[8px]">
          <span>Privacy Secured</span>
          <span>End-to-End Link</span>
          <span>Lunar Core</span>
        </div>
      </div>
    </div>
  );
};

export default Copilot;

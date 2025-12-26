
import React, { useState, useEffect, useRef } from 'react';

interface WindowProps {
  id: string;
  title: string;
  icon: string;
  zIndex: number;
  isMaximized: boolean;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize: (id: string) => void;
  onFocus: (id: string) => void;
  children: React.ReactNode;
}

const Window: React.FC<WindowProps> = ({
  id, title, icon, zIndex, isMaximized, onClose, onMinimize, onMaximize, onFocus, children
}) => {
  const [position, setPosition] = useState({ x: 150 + Math.random() * 50, y: 100 + Math.random() * 30 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; startPosX: number; startPosY: number } | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMaximized) return;
    onFocus(id);
    if ((e.target as HTMLElement).closest('.window-controls')) return;
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startPosX: position.x,
      startPosY: position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !dragRef.current) return;
      setPosition({
        x: dragRef.current.startPosX + (e.clientX - dragRef.current.startX),
        y: dragRef.current.startPosY + (e.clientY - dragRef.current.startY)
      });
    };
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const windowStyle: React.CSSProperties = isMaximized 
    ? { top: 0, left: 0, width: '100%', height: 'calc(100% - 84px)', zIndex }
    : { top: position.y, left: position.x, width: '850px', height: '580px', zIndex };

  return (
    <div
      className={`fixed flex flex-col overflow-hidden bg-[#121212]/95 text-white rounded-[20px] glass window-shadow border border-white/10 transition-shadow duration-300 ${isMaximized ? 'rounded-none' : ''}`}
      style={windowStyle}
      onMouseDown={() => onFocus(id)}
    >
      <div className="flex items-center justify-between px-5 py-4 cursor-default select-none" onMouseDown={handleMouseDown}>
        <div className="flex items-center gap-3">
          <span className="text-xl opacity-80">{icon}</span>
          <span className="text-xs uppercase tracking-widest font-light opacity-50">{title}</span>
        </div>
        <div className="flex gap-4 window-controls">
          <button onClick={() => onMinimize(id)} className="w-3 h-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors" title="Minimize" />
          <button onClick={() => onMaximize(id)} className="w-3 h-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors" title="Maximize" />
          <button onClick={() => onClose(id)} className="w-3 h-3 rounded-full bg-white/10 hover:bg-red-500/80 transition-colors" title="Close" />
        </div>
      </div>
      <div className="flex-1 overflow-auto relative rounded-b-[20px] bg-white/[0.02]">
        {children}
      </div>
    </div>
  );
};

export default Window;

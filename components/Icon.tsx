
import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, className = "", size = 20 }) => {
  // Simple mapping or custom SVG paths for Windows 11 icons
  switch (name) {
    case 'start':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M3 3H11V11H3V3Z" fill="#0078D4" />
          <path d="M13 3H21V11H13V3Z" fill="#0078D4" />
          <path d="M3 13H11V21H3V13Z" fill="#0078D4" />
          <path d="M13 13H21V21H13V13Z" fill="#0078D4" />
        </svg>
      );
    case 'android':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M10 5V2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3" />
          <path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
          <rect width="14" height="13" x="5" y="11" rx="2" />
          <path d="M9 16h.01" />
          <path d="M15 16h.01" />
        </svg>
      );
    default:
      return <div className={`w-[${size}px] h-[${size}px] bg-gray-400 rounded-sm ${className}`} />;
  }
};

export default Icon;


import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  color?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "", size = 24, color = "currentColor" }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Hexagonal Frame */}
      <path 
        d="M50 12L88 34V66L50 88L12 66V34L50 12Z" 
        stroke={color} 
        strokeWidth="3.5" 
        strokeLinejoin="round" 
        className="opacity-90"
      />
      
      {/* Crescent Moon */}
      <path 
        d="M58 35C58 46 49 55 38 55C33.5 55 29.5 53.5 26 51C30 58 38 62 46 62C57 62 66 53 66 42C66 35 62 28.5 56 25C57.2 28 58 31.5 58 35Z" 
        fill={color} 
      />

      {/* Stars - repositioned for better visual balance */}
      <circle cx="34" cy="36" r="1.2" fill={color} />
      <circle cx="48" cy="28" r="1" fill={color} />
      <circle cx="62" cy="46" r="1.5" fill={color} />
      <circle cx="56" cy="54" r="0.8" fill={color} />
      <circle cx="44" cy="42" r="1" fill={color} />
      <circle cx="32" cy="54" r="1.5" fill={color} />

      {/* Horizon / Water Reflection lines - more refined spacing */}
      <rect x="18" y="68" width="64" height="1.5" rx="0.75" fill={color} opacity="0.8" />
      <rect x="28" y="73" width="44" height="1.5" rx="0.75" fill={color} opacity="0.6" />
      <rect x="38" y="78" width="24" height="1.5" rx="0.75" fill={color} opacity="0.4" />
      <rect x="44" y="83" width="12" height="1.5" rx="0.75" fill={color} opacity="0.2" />
    </svg>
  );
};

export default Logo;

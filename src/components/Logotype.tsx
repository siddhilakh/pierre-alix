import React from 'react';
import { ThemeMode } from '../types';

interface LogotypeProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: ThemeMode;
  variant?: 'brand' | 'adaptive';
  className?: string;
  id?: string;
}

export const Logotype: React.FC<LogotypeProps> = ({
  size = 'md',
  theme = 'light',
  variant = 'adaptive',
  className = '',
  id,
}) => {
  // Sizing configurations
  const sizeStyles = {
    sm: {
      name: 'text-2xl sm:text-3xl leading-none',
      sub: 'text-[9px] sm:text-[10px] tracking-[0.28em] mt-0.5',
    },
    md: {
      name: 'text-3xl sm:text-4xl leading-none',
      sub: 'text-[10px] sm:text-[11px] tracking-[0.3em] mt-1',
    },
    lg: {
      name: 'text-4xl sm:text-5xl md:text-6xl leading-none',
      sub: 'text-xs sm:text-sm tracking-[0.32em] mt-1.5',
    },
    xl: {
      name: 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none',
      sub: 'text-xs sm:text-base tracking-[0.35em] mt-2',
    },
  };

  // Color styling based on mode and variant
  const isDark = theme === 'dark' || variant === 'brand';
  const nameColor = isDark
    ? 'text-[#C4E8D1] drop-shadow-[0_2px_12px_rgba(196,232,209,0.15)]' // Soft artisan mint from the brand logo
    : 'text-[#0E1B2F]'; // Deep French navy in light mode

  const subColor = 'text-[#D97736]'; // Warm terracotta / caramel accent

  return (
    <div
      id={id}
      className={`inline-flex flex-col items-center select-none text-center transition-colors duration-300 ${className}`}
    >
      {/* Hand-painted brush script title */}
      <span
        className={`font-brush font-bold tracking-tight inline-block transform -rotate-1 ${sizeStyles[size].name} ${nameColor}`}
        style={{
          fontFamily: "'Caveat', 'Kalam', cursive",
          letterSpacing: '-0.01em',
        }}
      >
        Pierre Alix
      </span>
      {/* Two-tier subtitle: BOULANGERIE with wide letter spacing */}
      <span
        className={`font-caps font-semibold uppercase ${sizeStyles[size].sub} ${subColor}`}
        style={{
          fontFamily: "'Montserrat', system-ui, sans-serif",
        }}
      >
        BOULANGERIE
      </span>
    </div>
  );
};

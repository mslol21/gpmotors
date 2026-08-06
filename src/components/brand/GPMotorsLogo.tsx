import React from 'react';

interface GPMotorsLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  customLogoUrl?: string;
  className?: string;
  glow?: boolean;
}

export const GPMotorsLogo: React.FC<GPMotorsLogoProps> = ({
  size = 'md',
  customLogoUrl = '/logo.png',
  className = '',
  glow = true,
}) => {
  const sizeMap = {
    sm: 'h-10 sm:h-12',
    md: 'h-14 sm:h-16',
    lg: 'h-20 sm:h-24',
    xl: 'h-28 sm:h-32',
    hero: 'h-32 sm:h-44 lg:h-52',
  };

  return (
    <div className={`relative inline-flex items-center group transition-transform duration-300 hover:scale-105 ${className}`}>
      {glow && (
        <div className="absolute inset-0 bg-[#E50914]/25 blur-2xl rounded-full group-hover:bg-[#E50914]/40 transition-all pointer-events-none" />
      )}
      <img
        src={customLogoUrl}
        alt="GP Motors Official Logo"
        className={`relative z-10 ${sizeMap[size]} w-auto object-contain filter drop-shadow-[0_0_15px_rgba(229,9,20,0.4)]`}
      />
    </div>
  );
};

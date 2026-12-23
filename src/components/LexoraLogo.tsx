import React, { useState } from 'react';

export type LogoVariant = 'horizontal' | 'compact' | 'mark' | 'stacked' | 'full' | 'image';
export type LogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface LexoraLogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  showTagline?: boolean;
  className?: string;
  id?: string;
  onClick?: () => void;
}

// Candidate image sources prioritizing the exact uploaded original image file
const LOGO_SOURCES = [
  '/ChatGPT Image Sep 13, 2026, 08_31_39 PM.png',
  '/ChatGPT%20Image%20Sep%2013,%202026,%2008_31_39%20PM.png',
  '/logo.png',
  '/lexora-logo.png',
  '/logo-mark.png'
];

export const LexoraLogo: React.FC<LexoraLogoProps> = ({
  size = 'md',
  className = '',
  id = 'lexora-brand-logo',
  onClick
}) => {
  const [sourceIndex, setSourceIndex] = useState(0);

  // Proportional scaling dimensions preserving exact 1:1 square aspect ratio
  const sizeClasses: Record<LogoSize, string> = {
    xs: 'h-9 w-9',
    sm: 'h-11 w-11',
    md: 'h-14 w-14 sm:h-16 sm:w-16',
    lg: 'h-24 w-24 sm:h-28 sm:w-28',
    xl: 'h-40 w-40 sm:h-48 sm:w-48'
  };

  const handleImageError = () => {
    if (sourceIndex < LOGO_SOURCES.length - 1) {
      setSourceIndex(prev => prev + 1);
    }
  };

  const currentSrc = LOGO_SOURCES[sourceIndex];

  return (
    <div
      id={id}
      onClick={onClick}
      className={`inline-flex items-center justify-center flex-shrink-0 select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <img
        src={currentSrc}
        alt="LEXORA - Find the right book for the way you learn"
        referrerPolicy="no-referrer"
        onError={handleImageError}
        className={`${sizeClasses[size]} aspect-square object-contain select-none transition-transform duration-200`}
      />
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { LexoraLogo } from './LexoraLogo';

interface SplashScreenProps {
  onComplete?: () => void;
  minDurationMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onComplete,
  minDurationMs = 1200
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFading(true);
      const fadeTimer = setTimeout(() => {
        setIsVisible(false);
        onComplete?.();
      }, 400);
      return () => clearTimeout(fadeTimer);
    }, minDurationMs);

    return () => clearTimeout(timer);
  }, [minDurationMs, onComplete]);

  if (!isVisible) return null;

  return (
    <div
      id="lexora-splash-screen"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050814] transition-opacity duration-400 select-none ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 translate-y-1/2 w-80 h-80 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Full Logo Presentation */}
      <div className="relative z-10 flex flex-col items-center max-w-md px-6">
        <LexoraLogo size="xl" id="splash-full-logo" />

        {/* Minimal loading track */}
        <div className="w-48 h-1 bg-slate-800/80 rounded-full mt-8 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-purple-500 via-indigo-400 to-cyan-400 rounded-full animate-[shimmer_1.5s_infinite]" />
        </div>
      </div>
    </div>
  );
};

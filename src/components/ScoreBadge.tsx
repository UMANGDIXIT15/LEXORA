import React from 'react';
import { Sparkles, Trophy, Award, CheckCircle } from 'lucide-react';

interface ScoreBadgeProps {
  score?: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  rank?: number;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({
  score = 85,
  size = 'md',
  showLabel = true,
  rank
}) => {
  const safeScore = Math.round(typeof score === 'number' && !isNaN(score) ? score : 85);

  // Color coding
  let colorClass = 'from-purple-500 to-indigo-600 border-purple-400 text-purple-200';
  let glowClass = 'shadow-purple-500/20';

  if (safeScore >= 90) {
    colorClass = 'from-emerald-500 to-teal-600 border-emerald-400 text-emerald-200';
    glowClass = 'shadow-emerald-500/25';
  } else if (safeScore >= 80) {
    colorClass = 'from-purple-500 to-indigo-600 border-purple-400 text-purple-200';
    glowClass = 'shadow-purple-500/20';
  } else if (safeScore >= 70) {
    colorClass = 'from-cyan-500 to-blue-600 border-cyan-400 text-cyan-200';
    glowClass = 'shadow-cyan-500/20';
  } else {
    colorClass = 'from-amber-500 to-orange-600 border-amber-400 text-amber-200';
    glowClass = 'shadow-amber-500/20';
  }

  if (size === 'sm') {
    return (
      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#0a0f20] border border-purple-500/30 text-xs font-mono font-bold text-white shadow-sm">
        <span className="text-purple-400">{safeScore}%</span>
        {showLabel && <span className="text-[10px] text-slate-400">Match</span>}
      </div>
    );
  }

  if (size === 'lg') {
    return (
      <div className={`relative p-[2px] rounded-2xl bg-gradient-to-br ${colorClass} shadow-xl ${glowClass}`}>
        <div className="bg-[#0a0f1e] px-4 py-3 rounded-[14px] flex items-center gap-3">
          {rank === 1 ? (
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Trophy className="w-5 h-5 animate-pulse" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
              <Sparkles className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-heading font-extrabold text-2xl text-white tracking-tight">{safeScore}%</span>
              <span className="text-xs text-slate-400 font-mono">Match</span>
            </div>
            {rank && (
              <span className="text-[11px] font-semibold text-purple-300">
                {rank === 1 ? 'Top Recommended #1' : `Rank #${rank}`}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0e1428] border border-purple-500/30 shadow-lg ${glowClass}`}>
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
      <span className="font-heading font-bold text-base text-white">{safeScore}%</span>
      {showLabel && <span className="text-xs text-purple-300 font-medium">Match</span>}
    </div>
  );
};

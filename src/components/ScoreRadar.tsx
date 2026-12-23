import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip
} from 'recharts';
import { MatchScoreBreakdown, Book } from '../types';

interface ScoreRadarProps {
  scores: MatchScoreBreakdown;
  book?: Book;
  compact?: boolean;
}

export const ScoreRadar: React.FC<ScoreRadarProps> = ({ scores, book, compact = false }) => {
  const safeScores = {
    syllabusMatch: scores?.syllabusMatch ?? 0,
    purposeMatch: scores?.purposeMatch ?? 0,
    levelMatch: scores?.levelMatch ?? 0,
    qualityScore: scores?.qualityScore ?? 0,
    contentMatch: scores?.contentMatch ?? 0,
    overallScore: scores?.overallScore ?? 0
  };

  const radarData = [
    { subject: 'Syllabus', score: safeScores.syllabusMatch, fullMark: 100 },
    { subject: 'Purpose', score: safeScores.purposeMatch, fullMark: 100 },
    { subject: 'Level', score: safeScores.levelMatch, fullMark: 100 },
    { subject: 'Quality', score: safeScores.qualityScore, fullMark: 100 },
    { subject: 'Content', score: safeScores.contentMatch, fullMark: 100 }
  ];

  if (compact) {
    return (
      <div className="space-y-2 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Syllabus Match (40%)
            </span>
            <span className="font-mono text-purple-300 font-bold">{scores.syllabusMatch}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full" style={{ width: `${scores.syllabusMatch}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Purpose Match (25%)
            </span>
            <span className="font-mono text-cyan-300 font-bold">{scores.purposeMatch}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-600 to-blue-500 rounded-full" style={{ width: `${scores.purposeMatch}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Level Match (20%)
            </span>
            <span className="font-mono text-emerald-300 font-bold">{scores.levelMatch}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 rounded-full" style={{ width: `${scores.levelMatch}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Quality Score (15%)
            </span>
            <span className="font-mono text-amber-300 font-bold">{scores.qualityScore}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-600 to-orange-500 rounded-full" style={{ width: `${scores.qualityScore}%` }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
      {/* Radar Chart */}
      <div className="h-56 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
            <PolarGrid stroke="#334155" strokeDasharray="3 3" />
            <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" tick={false} />
            <Radar
              name="Match Score"
              dataKey="score"
              stroke="#a855f7"
              fill="#8b5cf6"
              fillOpacity={0.45}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#8b5cf6',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '12px'
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Progress Bars */}
      <div className="space-y-3">
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-purple-300 font-medium">Syllabus Match (40% weight)</span>
            <span className="font-mono text-white font-bold">{scores.syllabusMatch}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: `${scores.syllabusMatch}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-cyan-300 font-medium">Purpose Match (25% weight)</span>
            <span className="font-mono text-white font-bold">{scores.purposeMatch}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${scores.purposeMatch}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-emerald-300 font-medium">Level Match (20% weight)</span>
            <span className="font-mono text-white font-bold">{scores.levelMatch}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" style={{ width: `${scores.levelMatch}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-amber-300 font-medium">Quality & Rigor (15% weight)</span>
            <span className="font-mono text-white font-bold">{scores.qualityScore}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${scores.qualityScore}%` }} />
          </div>
        </div>

        {book && (
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Concept Score: <strong className="text-purple-300 font-mono">{book.conceptScore}/100</strong></span>
            <span>Practice Score: <strong className="text-cyan-300 font-mono">{book.practiceScore}/100</strong></span>
            <span>Exam Score: <strong className="text-emerald-300 font-mono">{book.examScore}/100</strong></span>
          </div>
        )}
      </div>
    </div>
  );
};

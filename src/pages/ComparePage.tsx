import React, { useState, useEffect } from 'react';
import {
  Scale,
  Plus,
  X,
  Trophy,
  Award,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  BookOpen,
  Bookmark
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip
} from 'recharts';
import { Book } from '../types';
import { SEED_BOOKS } from '../data/seedBooks';
import { useLibrary } from '../context/LibraryContext';

interface ComparePageProps {
  onSelectBook: (book: Book) => void;
}

export const ComparePage: React.FC<ComparePageProps> = ({ onSelectBook }) => {
  const { compareList, toggleCompareBook, clearCompareList, addToLibrary, isBookSaved } = useLibrary();
  const [selectedBooks, setSelectedBooks] = useState<Book[]>([]);

  useEffect(() => {
    const list = (SEED_BOOKS || []).filter(b => compareList.includes(b.id));
    // Default to at least 2 books if empty
    if (list.length === 0) {
      const defaults = (SEED_BOOKS || []).slice(0, 2);
      setSelectedBooks(defaults);
    } else {
      setSelectedBooks(list);
    }
  }, [compareList]);

  // Category Winners Calculation
  const bestExam = [...selectedBooks].sort((a, b) => b.examScore - a.examScore)[0];
  const bestConcepts = [...selectedBooks].sort((a, b) => b.conceptScore - a.conceptScore)[0];
  const bestPractice = [...selectedBooks].sort((a, b) => b.practiceScore - a.practiceScore)[0];
  const bestBeginner = [...selectedBooks].sort((a, b) => b.beginnerScore - a.beginnerScore)[0];

  // Radar Data
  const radarDimensions = [
    { key: 'conceptScore', label: 'Conceptual Depth' },
    { key: 'practiceScore', label: 'Problem Practice' },
    { key: 'examScore', label: 'Exam Suitability' },
    { key: 'beginnerScore', label: 'Beginner Ease' },
    { key: 'advancedScore', label: 'Advanced Rigor' }
  ];

  const radarData = radarDimensions.map(dim => {
    const obj: any = { metric: dim.label };
    selectedBooks.forEach(b => {
      obj[b.title.split(':')[0]] = (b as any)[dim.key];
    });
    return obj;
  });

  const colorPalette = ['#a855f7', '#06b6d4', '#10b981', '#f59e0b'];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-purple-500/30 bg-[#0c1124]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2">
            <Scale className="w-3.5 h-3.5 text-cyan-400" />
            <span>Side-by-Side Evaluation Matrix</span>
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
            Academic Book Comparison
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Comparing {selectedBooks.length} textbooks across conceptual depth, practice problems, exam focus, and level fit.
          </p>
        </div>

        {selectedBooks.length > 0 && (
          <button
            onClick={clearCompareList}
            className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 transition"
            id="btn-clear-compare-page"
          >
            Clear All Selections
          </button>
        )}
      </div>

      {/* Category Winners Badges */}
      {selectedBooks.length >= 2 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-300">
              <Trophy className="w-4 h-4 text-purple-400" />
              <span>Best for Deep Concepts</span>
            </div>
            <p className="font-heading font-bold text-sm text-white truncate">{bestConcepts?.title.split(':')[0]}</p>
            <span className="text-[11px] text-purple-400 font-mono">Concept Score: {bestConcepts?.conceptScore}/100</span>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-300">
              <Trophy className="w-4 h-4 text-cyan-400" />
              <span>Best for Exam Prep</span>
            </div>
            <p className="font-heading font-bold text-sm text-white truncate">{bestExam?.title.split(':')[0]}</p>
            <span className="text-[11px] text-cyan-400 font-mono">Exam Score: {bestExam?.examScore}/100</span>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
              <Trophy className="w-4 h-4 text-emerald-400" />
              <span>Best for Coding Practice</span>
            </div>
            <p className="font-heading font-bold text-sm text-white truncate">{bestPractice?.title.split(':')[0]}</p>
            <span className="text-[11px] text-emerald-400 font-mono">Practice Score: {bestPractice?.practiceScore}/100</span>
          </div>

          <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Best for Beginners</span>
            </div>
            <p className="font-heading font-bold text-sm text-white truncate">{bestBeginner?.title.split(':')[0]}</p>
            <span className="text-[11px] text-amber-400 font-mono">Beginner Score: {bestBeginner?.beginnerScore}/100</span>
          </div>
        </div>
      )}

      {/* Visual Multi-Book Radar Overlay */}
      {selectedBooks.length >= 2 && (
        <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 bg-[#090d1e] space-y-3">
          <h3 className="text-xs font-mono text-purple-300 uppercase tracking-wider">
            Comparative Metric Radar Chart
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="metric" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} stroke="#475569" />
                {selectedBooks.map((b, idx) => (
                  <Radar
                    key={b.id}
                    name={b.title.split(':')[0]}
                    dataKey={b.title.split(':')[0]}
                    stroke={colorPalette[idx % colorPalette.length]}
                    fill={colorPalette[idx % colorPalette.length]}
                    fillOpacity={0.25}
                  />
                ))}
                <Legend wrapperStyle={{ fontSize: '11px', color: '#fff' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#8b5cf6', color: '#fff' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Main Side-by-Side Table Matrix */}
      <div className="rounded-3xl glass-panel border border-purple-500/30 bg-[#090e1e] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-[#060914]">
                <th className="p-4 w-48 text-slate-400 font-mono uppercase tracking-wider font-semibold">
                  Criteria
                </th>
                {selectedBooks.map(b => (
                  <th key={b.id} className="p-4 min-w-[220px] text-white space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-sm text-purple-300 truncate max-w-[160px]">
                        {b.title.split(':')[0]}
                      </span>
                      <button
                        onClick={() => toggleCompareBook(b.id)}
                        className="text-slate-500 hover:text-red-400 transition p-1"
                        title="Remove book from comparison"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-400 font-normal">by {b.author}</p>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              {/* Difficulty Level */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Target Level</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4">
                    <span className="px-2.5 py-1 rounded-md bg-purple-950/80 border border-purple-800 text-purple-200 font-mono font-bold">
                      {b.difficultyLevel}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Page Count */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Length & Depth</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4 font-mono font-bold text-cyan-300">
                    {b.pageCount} Pages ({b.edition} Ed)
                  </td>
                ))}
              </tr>

              {/* Code Language */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Code Language</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4 font-mono text-emerald-300">
                    {b.codeLanguage || 'Language Agnostic / Pseudocode'}
                  </td>
                ))}
              </tr>

              {/* Concept Score */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Conceptual Depth</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: `${b.conceptScore}%` }} />
                      </div>
                      <span className="font-mono font-bold text-purple-300">{b.conceptScore}/100</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Practice Score */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Problem Sets & Practice</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-500" style={{ width: `${b.practiceScore}%` }} />
                      </div>
                      <span className="font-mono font-bold text-cyan-300">{b.practiceScore}/100</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Exam Score */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Exam Suitability</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${b.examScore}%` }} />
                      </div>
                      <span className="font-mono font-bold text-emerald-300">{b.examScore}/100</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Key Strengths */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Top Strengths</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4 space-y-1 text-[11px]">
                    {(b.strengths || b.pros || []).slice(0, 2).map((s, idx) => (
                      <div key={idx} className="flex items-start gap-1 text-emerald-300">
                        <span>✓</span>
                        <span>{s}</span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>

              {/* Action Buttons */}
              <tr>
                <td className="p-4 font-semibold text-slate-400 bg-[#070b16]">Actions</td>
                {selectedBooks.map(b => (
                  <td key={b.id} className="p-4 space-y-2">
                    <button
                      onClick={() => onSelectBook(b)}
                      className="w-full py-1.5 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition"
                    >
                      View Details & 3D
                    </button>
                    <button
                      onClick={() => addToLibrary(b.id)}
                      className="w-full py-1.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs transition"
                    >
                      {isBookSaved(b.id) ? 'Saved in Vault' : 'Save to Library'}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

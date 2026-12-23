import React from 'react';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { SEED_BOOKS } from '../data/seedBooks';

interface CompareFloatingBarProps {
  onCompareClick: () => void;
}

export const CompareFloatingBar: React.FC<CompareFloatingBarProps> = ({ onCompareClick }) => {
  const { compareList, toggleCompareBook, clearCompareList } = useLibrary();

  if (compareList.length === 0) return null;

  const compareBooks = SEED_BOOKS.filter(b => compareList.includes(b.id));

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-2xl animate-in slide-in-from-bottom-5 duration-300" id="compare-floating-bar">
      <div className="p-3 sm:p-4 rounded-2xl glass-panel border border-purple-500/40 shadow-2xl bg-[#0d1226]/95 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left: Info & Chips */}
        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="w-9 h-9 rounded-xl bg-purple-600/30 border border-purple-400/40 text-purple-300 flex items-center justify-center flex-shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white">Compare Matrix</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-700/50">
                {compareList.length} / 4 Selected
              </span>
            </div>
            {/* Book Chips */}
            <div className="flex items-center gap-1.5 mt-1">
              {compareBooks.map(b => (
                <div
                  key={b.id}
                  className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-lg bg-slate-900 border border-purple-500/20 text-slate-200 max-w-[130px] truncate"
                >
                  <span className="truncate">{b.title.split(':')[0]}</span>
                  <button
                    onClick={() => toggleCompareBook(b.id)}
                    className="hover:text-red-400 text-slate-500 transition"
                    title="Remove from comparison"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={clearCompareList}
            className="text-xs text-slate-400 hover:text-white px-2 py-1.5 transition"
            id="btn-clear-compare-list"
          >
            Clear
          </button>
          <button
            onClick={onCompareClick}
            disabled={compareList.length < 2}
            className="py-2 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-xs shadow-lg shadow-purple-600/30 flex items-center gap-1.5 transition disabled:opacity-50"
            id="btn-launch-compare"
          >
            <span>{compareList.length < 2 ? 'Select 1 more' : 'Compare Matrix'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

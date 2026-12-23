import React, { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Trash2,
  Star,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Edit3
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { Book, LibraryItem, LibraryStatus } from '../types';

interface LibraryPageProps {
  onSelectBook: (book: Book) => void;
  onExploreClick: () => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({
  onSelectBook,
  onExploreClick
}) => {
  const { items, updateLibraryItem, removeLibraryItem } = useLibrary();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [progressInput, setProgressInput] = useState<number>(0);
  const [chapterInput, setChapterInput] = useState<string>('');

  const filteredItems = items.filter(item => {
    if (filterStatus === 'all') return true;
    return item.status === filterStatus;
  });

  const handleStartEdit = (item: LibraryItem) => {
    setEditingItem(item.id);
    setProgressInput(item.progressPercent || 0);
    setChapterInput(item.currentChapter || '');
  };

  const handleSaveProgress = async (id: string) => {
    await updateLibraryItem(id, {
      progressPercent: progressInput,
      currentChapter: chapterInput,
      status: progressInput >= 100 ? 'completed' : 'reading'
    });
    setEditingItem(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/30 bg-[#0c1124] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2">
            <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
            <span>Personal Textbook Vault</span>
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
            My Academic Library ({items.length})
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track reading progress, chapter bookmarks, and personalized study notes.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#080d1c] border border-slate-800">
          {[
            { id: 'all', label: `All (${items.length})` },
            { id: 'reading', label: `Reading (${items.filter(i => i.status === 'reading').length})` },
            { id: 'saved', label: `Saved (${items.filter(i => i.status === 'saved').length})` },
            { id: 'completed', label: `Completed (${items.filter(i => i.status === 'completed').length})` }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterStatus(f.id)}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition ${
                filterStatus === f.id
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              id={`filter-lib-${f.id}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div className="p-12 rounded-3xl glass-panel border border-purple-500/20 bg-[#090e1e] text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-purple-600/20 text-purple-300 border border-purple-500/40 mx-auto flex items-center justify-center">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="font-heading font-bold text-xl text-white">No Books in this Vault View</h3>
          <p className="text-xs text-slate-400">
            Use the Recommendation Wizard to find matched textbooks and save them to your library.
          </p>
          <button
            onClick={onExploreClick}
            className="py-2.5 px-6 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition"
            id="btn-empty-vault-find-books"
          >
            Find Academic Textbooks
          </button>
        </div>
      ) : (
        /* Books List Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => {
            const isEditing = editingItem === item.id;
            return (
              <div
                key={item.id}
                className="p-6 rounded-3xl glass-panel border border-purple-500/20 bg-[#090d1e] hover:border-purple-500/40 transition space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Status & Level Badge */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full border ${
                      item.status === 'reading'
                        ? 'bg-purple-950 text-purple-300 border-purple-800'
                        : item.status === 'completed'
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}>
                      {item.status}
                    </span>

                    <button
                      onClick={() => removeLibraryItem(item.id)}
                      className="p-1 rounded text-slate-500 hover:text-red-400 transition"
                      title="Remove from library"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Title & Author */}
                  <div>
                    <h3
                      onClick={() => onSelectBook(item.book)}
                      className="font-heading font-bold text-base text-white hover:text-purple-300 cursor-pointer transition line-clamp-2"
                    >
                      {item.book.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">by {item.book.author}</p>
                  </div>

                  {/* Reading Progress */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-800">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Reading Progress</span>
                      <span className="font-mono font-bold text-purple-300">{item.progressPercent || 0}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                        style={{ width: `${item.progressPercent || 0}%` }}
                      />
                    </div>
                    {item.currentChapter && (
                      <p className="text-[11px] text-cyan-300 font-mono truncate">{item.currentChapter}</p>
                    )}
                  </div>

                  {/* Inline Progress Editor */}
                  {isEditing ? (
                    <div className="p-3 rounded-xl bg-[#060914] border border-slate-800 space-y-2 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-400 block mb-1">Update Progress %</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={progressInput}
                          onChange={e => setProgressInput(parseInt(e.target.value) || 0)}
                          className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 block mb-1">Current Chapter</label>
                        <input
                          type="text"
                          value={chapterInput}
                          onChange={e => setChapterInput(e.target.value)}
                          placeholder="e.g. Chapter 4: Greedy Algorithms"
                          className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white"
                        />
                      </div>
                      <button
                        onClick={() => handleSaveProgress(item.id)}
                        className="w-full py-1 rounded bg-purple-600 text-white font-semibold text-[11px]"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleStartEdit(item)}
                      className="text-[11px] text-purple-400 hover:text-purple-300 flex items-center gap-1 font-mono"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Update Progress & Chapter</span>
                    </button>
                  )}

                  {/* Personal Notes Snippet */}
                  {item.notes && (
                    <div className="p-2.5 rounded-xl bg-[#060914] border border-slate-800 text-xs text-slate-400 italic line-clamp-2">
                      &ldquo;{item.notes}&rdquo;
                    </div>
                  )}
                </div>

                {/* Bottom Card Action */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => onSelectBook(item.book)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    <span>Inspect 3D</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {item.book.difficultyLevel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

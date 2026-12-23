import React, { useState } from 'react';
import {
  ArrowLeft,
  Star,
  BookOpen,
  Bookmark,
  Scale,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  Code2,
  GraduationCap,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  FileCheck
} from 'lucide-react';
import { Book, LibraryStatus } from '../types';
import { BookModel3D } from '../three/BookModel3D';
import { FeedbackModal } from '../components/FeedbackModal';
import { useLibrary } from '../context/LibraryContext';

interface BookDetailsPageProps {
  book: Book;
  onBack: () => void;
  onSelectSimilarBook: (book: Book) => void;
  onStartReadingPath: (book: Book) => void;
}

export const BookDetailsPage: React.FC<BookDetailsPageProps> = ({
  book,
  onBack,
  onSelectSimilarBook,
  onStartReadingPath
}) => {
  const { isBookSaved, getBookStatus, addToLibrary, updateLibraryItem, items, toggleCompareBook, compareList, showToast } = useLibrary();
  const [activeTab, setActiveTab] = useState<'overview' | 'chapters' | 'syllabus' | 'notes'>('overview');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [userNote, setUserNote] = useState('');
  const [userRating, setUserRating] = useState(5);

  const libraryItem = items.find(i => i.bookId === book.id);
  const currentStatus = libraryItem ? libraryItem.status : null;

  const handleStatusChange = async (newStatus: LibraryStatus) => {
    if (libraryItem) {
      await updateLibraryItem(libraryItem.id, { status: newStatus });
    } else {
      await addToLibrary(book.id, newStatus);
    }
  };

  const handleSaveNote = async () => {
    if (libraryItem) {
      await updateLibraryItem(libraryItem.id, { notes: userNote, userRating });
      showToast('Personal study notes saved!');
    } else {
      await addToLibrary(book.id, 'reading', userNote);
      showToast('Added to library and saved notes!');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Back Navigation */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-purple-300 hover:text-white px-3 py-1.5 rounded-xl bg-[#0d1224] border border-purple-500/30 transition"
        id="btn-back-from-book-details"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Recommendations</span>
      </button>

      {/* Main Grid: Left 3D Viewer & Quick Info, Right Detailed Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (5 Cols): 3D Model & Meta Attributes */}
        <div className="lg:col-span-5 space-y-6">
          {/* Interactive 3D Canvas */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-cyan-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive 360° 3D Inspector
              </span>
            </div>
            <BookModel3D book={book} height="380px" autoRotate={true} />
          </div>

          {/* Quick Academic Profile Card */}
          <div className="p-5 rounded-2xl glass-panel border border-purple-500/20 bg-[#090d1e] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Academic Standing</span>
              <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{book.rating} / 5.0</span>
                <span className="text-xs text-slate-500">({book.reviewsCount.toLocaleString()})</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-500 block">Level</span>
                <span className="font-semibold text-purple-300">{book.difficultyLevel}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-500 block">Length</span>
                <span className="font-semibold text-cyan-300">{book.pageCount} Pages</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-500 block">Edition</span>
                <span className="font-semibold text-slate-200">{book.edition}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-500 block">Code / Lang</span>
                <span className="font-semibold text-emerald-300">{book.codeLanguage || 'Pseudocode'}</span>
              </div>
            </div>

            {/* Library Status Dropdown / Buttons */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-xs font-medium text-slate-300 block">My Library Vault Status</span>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <button
                  onClick={() => handleStatusChange('reading')}
                  className={`py-2 px-2 rounded-xl font-semibold border transition ${
                    currentStatus === 'reading'
                      ? 'bg-purple-600 border-purple-400 text-white shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                  id="btn-status-reading"
                >
                  Reading
                </button>
                <button
                  onClick={() => handleStatusChange('saved')}
                  className={`py-2 px-2 rounded-xl font-semibold border transition ${
                    currentStatus === 'saved'
                      ? 'bg-purple-600 border-purple-400 text-white shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                  id="btn-status-saved"
                >
                  Saved
                </button>
                <button
                  onClick={() => handleStatusChange('completed')}
                  className={`py-2 px-2 rounded-xl font-semibold border transition ${
                    currentStatus === 'completed'
                      ? 'bg-emerald-600 border-emerald-400 text-white shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                  id="btn-status-completed"
                >
                  Completed
                </button>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => onStartReadingPath(book)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition"
                id="btn-book-detail-reading-path"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Generate 4-Week Study Schedule</span>
              </button>

              <button
                onClick={() => toggleCompareBook(book.id)}
                className={`w-full py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                  compareList.includes(book.id)
                    ? 'bg-cyan-950/60 border-cyan-400 text-cyan-200'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                }`}
                id="btn-book-detail-compare"
              >
                <Scale className="w-4 h-4" />
                <span>{compareList.includes(book.id) ? 'Selected for Comparison' : 'Add to Compare Matrix'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Book Content, Scores & Chapters */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Title Banner */}
          <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 bg-[#0b1022] space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {book.purposeTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs px-3 py-1 rounded-lg bg-purple-950/80 border border-purple-800 text-purple-200 font-mono"
                >
                  ★ {tag}
                </span>
              ))}
            </div>

            <div>
              <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
                {book.title}
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Written by <strong className="text-purple-300">{book.author}</strong> • Published by {book.publisher} ({book.publicationYear})
              </p>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {book.description}
            </p>

            {/* Dimensional Score Breakdown Cards */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-800 text-center">
              <div className="p-2.5 rounded-xl bg-[#070b16] border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Concept</span>
                <span className="font-heading font-bold text-base text-purple-300">{book.conceptScore}/100</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#070b16] border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Practice</span>
                <span className="font-heading font-bold text-base text-cyan-300">{book.practiceScore}/100</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#070b16] border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Exam Fit</span>
                <span className="font-heading font-bold text-base text-emerald-300">{book.examScore}/100</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#070b16] border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Beginner</span>
                <span className="font-heading font-bold text-base text-amber-300">{book.beginnerScore}/100</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#070b16] border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Advanced</span>
                <span className="font-heading font-bold text-base text-indigo-300">{book.advancedScore}/100</span>
              </div>
            </div>
          </div>

          {/* Sub-Tabs: Overview vs Chapters vs Syllabus vs Notes */}
          <div className="flex items-center gap-2 p-1 rounded-2xl bg-[#080d1c] border border-slate-800">
            {[
              { id: 'overview', label: 'Evaluation & Pros/Cons' },
              { id: 'chapters', label: `Table of Contents (${book.tableOfContents.length})` },
              { id: 'syllabus', label: `Syllabus Topics (${book.syllabusTopics.length})` },
              { id: 'notes', label: 'Personal Notes' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
                id={`tab-book-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: OVERVIEW & PROS/CONS */}
          {activeTab === 'overview' && (
            <div className="p-6 rounded-3xl glass-panel border border-purple-500/20 bg-[#090e1e] space-y-6 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
                  <h3 className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Key Academic Strengths
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {(book.strengths || book.pros || []).map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-2">
                  <h3 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-amber-400" />
                    Learner Considerations
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {(book.weaknesses || book.cons || []).map((w, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prerequisites */}
              {book.prerequisites && book.prerequisites.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#060914] border border-slate-800 space-y-2 text-xs">
                  <span className="text-purple-300 font-semibold block">Recommended Prerequisites:</span>
                  <div className="flex flex-wrap gap-2">
                    {book.prerequisites.map((p, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-purple-950/60 border border-purple-800/40 text-purple-200">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: TABLE OF CONTENTS */}
          {activeTab === 'chapters' && (
            <div className="p-6 rounded-3xl glass-panel border border-purple-500/20 bg-[#090e1e] space-y-3 animate-in fade-in">
              <h3 className="text-xs font-mono text-purple-300 uppercase tracking-wider mb-2">
                Complete Chapter Breakdown & Sequence
              </h3>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                {book.tableOfContents.map((chap, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#060914] border border-slate-800/80 flex items-center justify-between text-xs text-slate-200 hover:border-purple-500/40 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-purple-400 text-[11px] px-2 py-0.5 rounded bg-purple-950">
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                      <span className="font-medium">{chap}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono">Module {idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SYLLABUS TOPICS */}
          {activeTab === 'syllabus' && (
            <div className="p-6 rounded-3xl glass-panel border border-purple-500/20 bg-[#090e1e] space-y-4 animate-in fade-in">
              <h3 className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                Extracted Syllabus Topics Covered by this Book
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {book.syllabusTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-[#060914] border border-slate-800 flex items-center gap-2 text-xs text-slate-200"
                  >
                    <FileCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PERSONAL NOTES */}
          {activeTab === 'notes' && (
            <div className="p-6 rounded-3xl glass-panel border border-purple-500/20 bg-[#090e1e] space-y-4 animate-in fade-in">
              <h3 className="text-xs font-mono text-purple-300 uppercase tracking-wider">
                My Study Notes & Chapter Highlights
              </h3>
              <textarea
                value={userNote || libraryItem?.notes || ''}
                onChange={e => setUserNote(e.target.value)}
                placeholder="Write your personal insights, exam formulas, or key chapter reminders here..."
                rows={6}
                className="w-full px-4 py-3 rounded-2xl bg-[#060914] border border-slate-800 text-sm text-white focus:outline-none focus:border-purple-500 placeholder-slate-600"
                id="textarea-book-notes"
              />
              <button
                onClick={handleSaveNote}
                className="py-2 px-5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition"
                id="btn-save-personal-notes"
              >
                Save Study Notes
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Feedback Modal */}
      {feedbackOpen && (
        <FeedbackModal
          isOpen={true}
          onClose={() => setFeedbackOpen(false)}
          book={book}
        />
      )}
    </div>
  );
};

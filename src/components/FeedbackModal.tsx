import React, { useState } from 'react';
import { X, ThumbsUp, ThumbsDown, Star, Sparkles, Check } from 'lucide-react';
import { Book } from '../types';
import { api } from '../services/api';
import { useLibrary } from '../context/LibraryContext';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book;
  recommendationQuery?: any;
  onSubmitted?: () => void;
}

const TAG_OPTIONS = [
  'Accurate Syllabus Match',
  'Great Problem Sets',
  'Clear Conceptual Proofs',
  'Level Appropriate',
  'Best for Midterm / Exam',
  'Too Theoretical',
  'Missing Some Syllabus Topics',
  'Too Difficult'
];

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  book,
  recommendationQuery
}) => {
  const { showToast } = useLibrary();
  const [isUseful, setIsUseful] = useState<boolean | null>(true);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Accurate Syllabus Match']);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.submitFeedback({
        bookId: book.id,
        recommendationQuery,
        isUseful: isUseful ?? true,
        rating,
        feedbackText: comment,
        selectedTags
      });
      setSubmitted(true);
      showToast('Thank you! Your feedback helps refine future recommendations.');
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 1500);
    } catch (err) {
      showToast('Failed to record feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in" id="feedback-modal-backdrop">
      <div className="relative w-full max-w-lg rounded-2xl glass-panel border border-purple-500/40 shadow-2xl p-6 bg-[#0c1122] text-slate-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          id="btn-close-feedback-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
              <Check className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white">Feedback Recorded!</h3>
            <p className="text-sm text-slate-400">
              The recommendation engine will adapt to your preference vectors for future queries.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-purple-400 text-xs font-mono mb-1 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Adaptive Learning Feedback
              </div>
              <h3 className="text-lg font-heading font-bold text-white">
                How accurate was this recommendation?
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {book.title} • by {book.author}
              </p>
            </div>

            {/* Thumbs Up / Down */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsUseful(true)}
                className={`flex-1 py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 text-sm font-medium transition ${
                  isUseful === true
                    ? 'bg-purple-600/30 border-purple-400 text-white shadow-lg shadow-purple-500/20'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
                id="btn-feedback-thumbs-up"
              >
                <ThumbsUp className="w-4 h-4 text-purple-300" />
                <span>Helpful / Accurate</span>
              </button>

              <button
                type="button"
                onClick={() => setIsUseful(false)}
                className={`flex-1 py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 text-sm font-medium transition ${
                  isUseful === false
                    ? 'bg-red-950/40 border-red-400 text-red-200 shadow-lg shadow-red-500/20'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
                id="btn-feedback-thumbs-down"
              >
                <ThumbsDown className="w-4 h-4 text-red-300" />
                <span>Not Relevant</span>
              </button>
            </div>

            {/* 5-Star Rating */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Book Quality & Syllabus Fit (1 to 5)</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 text-slate-600 hover:scale-110 transition"
                    id={`btn-star-${star}`}
                  >
                    <Star
                      className={`w-6 h-6 ${(hoverRating || rating) >= star ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`}
                    />
                  </button>
                ))}
                <span className="text-xs font-mono text-amber-300 ml-2">{rating}/5 Stars</span>
              </div>
            </div>

            {/* Tag Pills */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-300">Select Specific Attributes</label>
              <div className="flex flex-wrap gap-2">
                {TAG_OPTIONS.map(tag => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`text-xs px-2.5 py-1 rounded-lg border transition ${
                        isSelected
                          ? 'bg-purple-600/30 border-purple-400 text-purple-200 font-medium'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comment */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Personal Notes / Comments (Optional)</label>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="E.g., matched MIT 6.006 exam style, great problems in chapter 16..."
                rows={3}
                className="w-full px-3 py-2 rounded-xl bg-[#090d1a] border border-slate-800 text-sm text-white focus:outline-none focus:border-purple-500 placeholder-slate-600"
                id="input-feedback-comment"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-600/30 transition-all disabled:opacity-50"
              id="btn-submit-feedback"
            >
              {isSubmitting ? 'Saving Feedback...' : 'Submit Evaluation'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

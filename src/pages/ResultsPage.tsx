import React, { useState } from 'react';
import {
  Sparkles,
  Trophy,
  ArrowRight,
  BookOpen,
  Bookmark,
  Scale,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Layers,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Compass,
  FileText,
  ExternalLink,
  Play,
  HelpCircle,
  Search,
  Send,
  Check,
  Award,
  Globe,
  Youtube,
  GraduationCap,
  School,
  BookMarked,
  Lightbulb,
  FileCheck,
  AlertTriangle
} from 'lucide-react';
import {
  RecommendationResponse,
  Book,
  BookRecommendation,
  StudyResultsResponse,
  LearningSource,
  EducationalVideo,
  LearningSourceCategory
} from '../types';
import { ScoreBadge } from '../components/ScoreBadge';
import { ScoreRadar } from '../components/ScoreRadar';
import { FeedbackModal } from '../components/FeedbackModal';
import { useLibrary } from '../context/LibraryContext';
import { api } from '../services/api';

interface ResultsPageProps {
  results?: RecommendationResponse | null;
  studyResults?: StudyResultsResponse | null;
  onSelectBook: (book: Book) => void;
  onStartReadingPath: (book: Book) => void;
  onModifyQuery: () => void;
  onCompare: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  results,
  studyResults,
  onSelectBook,
  onStartReadingPath,
  onModifyQuery,
  onCompare
}) => {
  const { isBookSaved, addToLibrary, compareList, toggleCompareBook, showToast } = useLibrary();
  const [feedbackBook, setFeedbackBook] = useState<Book | null>(null);

  // Recommendations
  const recommendations = results?.recommendations || [];
  const top1 = recommendations[0];
  const otherRecs = recommendations.slice(1);
  const [expandedBreakdownId, setExpandedBreakdownId] = useState<string | null>(top1?.book?.id || null);

  // Sources & Videos & QuickInfo
  const query = studyResults?.query;
  const bestSources = studyResults?.bestSources || [];
  const relevantVideos = studyResults?.relevantVideos || [];
  const quickInfo = studyResults?.quickInfo;
  const fallbackSearchUrls = studyResults?.fallbackSearchUrls || {
    googleSearchUrl: `https://www.google.com/search?q=${encodeURIComponent(query?.subjectOrTopic || 'academic study')}`,
    googleScholarUrl: `https://scholar.google.com/scholar?q=${encodeURIComponent(query?.subjectOrTopic || 'academic study')}`,
    youtubeSearchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(query?.subjectOrTopic || 'academic study')}`
  };

  // Ask AI state
  const [aiQuestion, setAiQuestion] = useState<string>('');
  const [isAskingAi, setIsAskingAi] = useState<boolean>(false);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [followUpSuggestions, setFollowUpSuggestions] = useState<string[]>([
    'What are the most common exam questions on this topic?',
    'Can you explain this with a real-world intuitive analogy?',
    'What are the high-yield formulas and definitions to remember?'
  ]);

  if (!results && !studyResults) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-xl shadow-purple-500/10">
          <BookOpen className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-heading font-black text-white">No Study Results Yet</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Please start an academic discovery search to find official portals, accredited videos, and recommended textbooks.
          </p>
        </div>
        <button
          onClick={onModifyQuery}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold transition shadow-lg shadow-purple-600/30"
          id="btn-empty-start-search"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Start Search</span>
        </button>
      </div>
    );
  }

  const handleAskAiSubmit = async (questionToAsk?: string) => {
    const q = (questionToAsk || aiQuestion).trim();
    if (!q) return;

    setIsAskingAi(true);
    try {
      const resp = await api.askAiAboutTopic({
        question: q,
        context: query || {
          subjectOrTopic: 'Computer Science',
          institutionType: 'university',
          classOrYearOrSemester: 'Not applicable',
          helpGoal: 'learn'
        }
      });
      setAiAnswer(resp.answer);
      if (resp.suggestedFollowUps && resp.suggestedFollowUps.length > 0) {
        setFollowUpSuggestions(resp.suggestedFollowUps);
      }
      setAiQuestion('');
    } catch (err: any) {
      showToast(err.message || 'AI request failed');
    } finally {
      setIsAskingAi(false);
    }
  };

  const getCategoryBadge = (cat: LearningSourceCategory) => {
    switch (cat) {
      case 'official':
        return {
          label: 'Official Board / Govt',
          classes: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
        };
      case 'institution':
        return {
          label: 'Premier Institution (IIT/MIT)',
          classes: 'bg-indigo-950/60 border-indigo-500/40 text-indigo-300'
        };
      case 'platform':
        return {
          label: 'Accredited Platform',
          classes: 'bg-purple-950/60 border-purple-500/40 text-purple-300'
        };
      case 'reference':
      default:
        return {
          label: 'Verified Reference',
          classes: 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300'
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-10">
      {/* Top Search Context Bar */}
      <div className="p-4 sm:p-5 rounded-2xl glass-panel border border-purple-500/30 bg-[#0c1124]/90 backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
              Study Intelligence Results
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-xs text-slate-400">
              Verified Sources & AI Guidance
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-200">
            <span className="font-heading font-bold text-white text-base">
              {query?.subjectOrTopic || 'Academic Study'}
            </span>
            {query?.institutionName && (
              <span className="px-2.5 py-0.5 rounded-full bg-purple-900/40 border border-purple-500/30 text-xs text-purple-300">
                {query.institutionName}
              </span>
            )}
            {query?.classOrYearOrSemester && query.classOrYearOrSemester !== 'Not applicable' && (
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-900/40 border border-cyan-500/30 text-xs text-cyan-300">
                {query.classOrYearOrSemester}
              </span>
            )}
            {query?.helpGoal && (
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-xs text-slate-300 capitalize">
                Goal: {query.helpGoal.replace('_', ' ')}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={onModifyQuery}
          className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141b36] hover:bg-[#1a2347] border border-purple-500/40 text-xs font-semibold text-white transition shadow-sm"
          id="btn-search-again-top"
        >
          <RotateCcw className="w-3.5 h-3.5 text-purple-400" />
          <span>Search Again</span>
        </button>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 1. QUICK INFORMATION SECTION (Clearly Labeled)      */}
      {/* ---------------------------------------------------- */}
      {quickInfo && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-400" />
              <h2 className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight">
                Quick Information
              </h2>
            </div>
            {/* Clear AI Attribution Tag as Mandated */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-mono font-medium">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>AI-generated explanation</span>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl glass-panel border border-amber-500/20 bg-[#0c1020]/95 shadow-xl space-y-5">
            {/* Topic Title & Overview */}
            <div className="space-y-2">
              <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                {quickInfo.topicTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {quickInfo.overview}
              </p>
            </div>

            {/* Basic Explanation (Analogy / Intuition) */}
            {quickInfo.basicExplanation && (
              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-1.5">
                <span className="text-xs font-mono text-purple-300 uppercase tracking-wider font-semibold">
                  Conceptual Intuition
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {quickInfo.basicExplanation}
                </p>
              </div>
            )}

            {/* 2-Column Grid: Important Concepts & Key Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Important Concepts */}
              <div className="p-4 rounded-xl bg-[#070b18] border border-slate-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Important Concepts</span>
                </div>
                <ul className="space-y-1.5">
                  {(quickInfo.importantConcepts || []).map((c, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Points & Formulas */}
              <div className="p-4 rounded-xl bg-[#070b18] border border-slate-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider font-semibold">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Key Takeaways & Formulas</span>
                </div>
                <ul className="space-y-1.5">
                  {(quickInfo.keyPoints || []).map((k, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-purple-400 font-bold">•</span>
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Exam Relevance */}
            {quickInfo.examRelevance && (
              <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-200 flex items-start gap-2.5">
                <GraduationCap className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-cyan-300">Exam Relevance & Scoring: </span>
                  <span className="text-slate-300">{quickInfo.examRelevance}</span>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------------------------------------------------- */}
      {/* 2. BEST LEARNING SOURCES (Official & Verified)     */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-purple-400" />
              <h2 className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight">
                Best Learning Sources
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Prioritized by official boards, premier universities (IIT/MIT), and accredited academic platforms.
            </p>
          </div>
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Real URLs</span>
          </div>
        </div>

        {bestSources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bestSources.map((source) => {
              const badge = getCategoryBadge(source.sourceType);
              return (
                <div
                  key={source.id}
                  className="p-5 rounded-2xl glass-panel border border-purple-500/20 bg-[#090e22]/90 hover:border-purple-400/50 transition flex flex-col justify-between space-y-4 group shadow-lg"
                  id={`source-card-${source.id}`}
                >
                  <div className="space-y-2.5">
                    {/* Header: Website Name & Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-purple-300 font-semibold truncate">
                        {source.websiteName}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono border ${badge.classes}`}>
                        {badge.label}
                      </span>
                    </div>

                    {/* Page Title */}
                    <h3 className="font-heading font-bold text-base text-white group-hover:text-purple-300 transition">
                      {source.pageTitle}
                    </h3>

                    {/* Why It Is Useful */}
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {source.explanation}
                    </p>
                  </div>

                  {/* Real Clickable Link */}
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-500 truncate max-w-[200px]">
                      {source.url.replace(/^https?:\/\//, '')}
                    </span>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition shadow-md"
                      id={`link-source-${source.id}`}
                    >
                      <span>Visit Source</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Strict Mandated Fallback when no reliable source found */
          <div className="p-8 rounded-2xl bg-[#0c1022] border border-red-500/30 text-center space-y-4">
            <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">
              No reliable source found for this exact query.
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              We couldn't verify an exact accredited repository link for this specific combination. Please explore verified Google Search and Google Scholar results:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={fallbackSearchUrls.googleSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search on Google</span>
              </a>
              <a
                href={fallbackSearchUrls.googleScholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Search Google Scholar</span>
              </a>
            </div>
          </div>
        )}
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. RELEVANT VIDEOS (Real YouTube Links)              */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Youtube className="w-5 h-5 text-red-400" />
              <h2 className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight">
                Relevant Videos
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Curated lectures and video walkthroughs from verified educational channels.
            </p>
          </div>
          <a
            href={fallbackSearchUrls.youtubeSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-mono"
          >
            <span>Search YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {relevantVideos.map((video) => (
            <div
              key={video.id}
              className="rounded-2xl glass-panel border border-slate-800 bg-[#090d1e] overflow-hidden flex flex-col justify-between hover:border-red-500/40 transition group shadow-lg"
              id={`video-card-${video.id}`}
            >
              {/* Thumbnail / Video Banner */}
              <div className="relative aspect-video bg-slate-900 overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300 opacity-90"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>
                {video.duration && (
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                    {video.duration}
                  </span>
                )}
              </div>

              {/* Video Info */}
              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono text-red-400 font-semibold">
                    {video.channelName}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-white line-clamp-2 mt-0.5 group-hover:text-red-300 transition">
                    {video.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                    {video.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800">
                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 rounded-xl bg-[#13192f] hover:bg-red-600/20 border border-slate-700 hover:border-red-500/40 text-xs font-semibold text-white transition flex items-center justify-center gap-2"
                    id={`btn-watch-video-${video.id}`}
                  >
                    <Play className="w-3.5 h-3.5 text-red-400 fill-current" />
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 4. OPTIONAL AI HELP (Contextual Ask AI)              */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h2 className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight">
                Ask LEXORA AI
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Context-aware assistance: LEXORA already knows your subject, board, and level.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30">
            Interactive Mentor
          </span>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-cyan-500/30 bg-[#070d1e]/95 shadow-2xl space-y-5">
          {/* Context Banner */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 pb-3 border-b border-slate-800">
            <span className="text-cyan-300 font-semibold">Active Context:</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              Topic: {query?.subjectOrTopic || 'General'}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              Institution: {query?.institutionName || query?.institutionType || 'General'}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              Level: {query?.classOrYearOrSemester || 'General'}
            </span>
          </div>

          {/* Question Input Form */}
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isAskingAi) handleAskAiSubmit();
                }}
                placeholder="Ask any specific question, derivation, or problem regarding this topic..."
                className="flex-1 px-4 py-3 rounded-xl bg-[#050814] border border-cyan-500/40 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                id="input-ask-ai-question"
              />
              <button
                onClick={() => handleAskAiSubmit()}
                disabled={isAskingAi || !aiQuestion.trim()}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-xs sm:text-sm font-bold transition shadow-lg shadow-cyan-600/30 flex items-center gap-2 disabled:opacity-50"
                id="btn-ask-ai-submit"
              >
                {isAskingAi ? (
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    <span>Ask AI</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>

            {/* Quick Follow-up Suggestions */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-mono text-slate-400">Suggested queries:</span>
              {followUpSuggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleAskAiSubmit(sug)}
                  className="px-2.5 py-1 rounded-lg text-xs bg-slate-900/80 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-200 transition text-left"
                >
                  "{sug}"
                </button>
              ))}
            </div>
          </div>

          {/* AI Answer Display */}
          {aiAnswer && (
            <div className="p-5 rounded-xl bg-[#040714] border border-cyan-500/30 space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 font-semibold">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>LEXORA AI Explanation</span>
                </div>
                <button
                  onClick={() => setAiAnswer(null)}
                  className="text-xs text-slate-500 hover:text-slate-300"
                >
                  Dismiss
                </button>
              </div>
              <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line font-light">
                {aiAnswer}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 5. RECOMMENDED ACADEMIC TEXTBOOKS (Existing Catalog)  */}
      {/* ---------------------------------------------------- */}
      {recommendations.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                <h2 className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight">
                  Recommended Academic Textbooks
                </h2>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Matched to your level and purpose with explainable scoring breakdown.
              </p>
            </div>
            <button
              onClick={onCompare}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-900/40 hover:bg-purple-800/40 border border-purple-500/40 text-purple-300 text-xs font-semibold transition"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Compare Books ({compareList.length})</span>
            </button>
          </div>

          {/* Top Recommendation Spotlight */}
          {top1 && (
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border-2 border-purple-500/50 bg-[#0d1229]/95 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/20 pb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>Rank #1 Primary Recommendation</span>
                </div>
                <ScoreBadge score={top1.matchScores?.overallScore ?? 88} size="lg" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Book Cover */}
                <div className="md:col-span-3 flex flex-col items-center">
                  <div className="w-36 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border border-purple-500/40 bg-slate-900">
                    <img
                      src={top1.book.coverImage}
                      alt={top1.book.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Details & Rationale */}
                <div className="md:col-span-9 space-y-4">
                  <div>
                    <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
                      {top1.book.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-purple-300 font-mono mt-0.5">
                      {(Array.isArray((top1.book as any)?.authors) ? (top1.book as any).authors.join(', ') : (top1.book?.author || 'Author'))} • {top1.book?.edition} ({top1.book?.publicationYear || (top1.book as any)?.year || ''})
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {top1.book.description}
                  </p>

                  <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-1.5">
                    <span className="text-xs font-mono text-purple-300 uppercase tracking-wider font-semibold">
                      Why this fits your profile:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {top1.explanation}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => onSelectBook(top1.book)}
                      className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold transition shadow-lg shadow-purple-600/30 flex items-center gap-2"
                      id={`btn-view-details-${top1.book.id}`}
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>View Full Details</span>
                    </button>
                    <button
                      onClick={() => onStartReadingPath(top1.book)}
                      className="px-4 py-2.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/40 text-cyan-300 text-xs sm:text-sm font-semibold transition flex items-center gap-2"
                      id={`btn-reading-path-${top1.book.id}`}
                    >
                      <Compass className="w-4 h-4 text-cyan-400" />
                      <span>Study Path</span>
                    </button>
                    <button
                      onClick={() => toggleCompareBook(top1.book.id)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition flex items-center gap-2"
                    >
                      <Scale className="w-4 h-4" />
                      <span>{compareList.includes(top1.book.id) ? 'Remove Compare' : 'Add to Compare'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Recommendations */}
          {otherRecs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {otherRecs.map((rec, idx) => (
                <div
                  key={rec.book.id}
                  className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#090d1e] hover:border-purple-500/40 transition flex flex-col justify-between space-y-4"
                  id={`rec-book-card-${rec.book.id}`}
                >
                  <div className="flex gap-4">
                    <div className="w-20 aspect-[3/4] rounded-lg overflow-hidden flex-shrink-0 bg-slate-900 border border-slate-800">
                      <img
                        src={rec.book.coverImage}
                        alt={rec.book.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-purple-400 font-semibold">
                          Rank #{idx + 2}
                        </span>
                        <ScoreBadge score={rec.matchScores?.overallScore ?? 80} size="sm" />
                      </div>
                      <h4 className="font-heading font-bold text-sm text-white line-clamp-1">
                        {rec.book.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-mono">
                        {(Array.isArray((rec.book as any)?.authors) ? (rec.book as any).authors[0] : (rec.book?.author || 'Author'))} • {rec.book.edition}
                      </p>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {rec.explanation}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      onClick={() => onSelectBook(rec.book)}
                      className="text-xs font-semibold text-purple-300 hover:text-purple-200 transition flex items-center gap-1"
                    >
                      <span>Explore Book</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => toggleCompareBook(rec.book.id)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      {compareList.includes(rec.book.id) ? 'Remove' : '+ Compare'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Bottom Search Again & Actions Footer */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-950/30 via-[#0c1022] to-cyan-950/30 border border-purple-500/20 text-center space-y-4">
        <h3 className="font-heading font-bold text-lg text-white">
          Looking for something else?
        </h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          You can adjust your topic, board, or class anytime to get another curated list of learning sources and books.
        </p>
        <button
          onClick={onModifyQuery}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold transition shadow-xl shadow-purple-600/30"
          id="btn-search-again-bottom"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Start a New Search</span>
        </button>
      </div>

      {/* Optional Feedback Modal */}
      {feedbackBook && (
        <FeedbackModal
          isOpen={!!feedbackBook}
          book={feedbackBook}
          onClose={() => setFeedbackBook(null)}
          onSubmitted={() => {
            setFeedbackBook(null);
            showToast('Thank you for your feedback!');
          }}
        />
      )}
    </div>
  );
};

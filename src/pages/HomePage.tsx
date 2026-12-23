import React, { useState } from 'react';
import {
  Sparkles,
  Compass,
  FileText,
  Scale,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Search,
  ChevronRight,
  Star,
  Award
} from 'lucide-react';
import { ThreeDHero } from '../three/ThreeDHero';
import { Bookshelf3D } from '../three/Bookshelf3D';
import { ScoreBadge } from '../components/ScoreBadge';
import { SEED_BOOKS } from '../data/seedBooks';
import { SAMPLE_SYLLABI } from '../data/sampleSyllabi';
import { Book, RecommendationRequest } from '../types';

interface HomePageProps {
  onStartWizard: (initialQuery?: Partial<RecommendationRequest>) => void;
  onSelectBook: (book: Book) => void;
  onExploreSubject: (subject: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onStartWizard,
  onSelectBook,
  onExploreSubject
}) => {
  const [quickSearch, setQuickSearch] = useState('');
  const featuredBooks = (SEED_BOOKS || []).slice(0, 4);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      onStartWizard({ subject: quickSearch.trim() });
    } else {
      onStartWizard();
    }
  };

  const academicSubjects = [
    { name: 'Data Structures & Algorithms', icon: '⚡', count: '14 Books', desc: 'Asymptotic complexity, Trees, Graphs, Dynamic Programming' },
    { name: 'Operating Systems', icon: '💻', count: '10 Books', desc: 'Processes, Virtual Memory, Concurrency, File Systems' },
    { name: 'Database Management Systems', icon: '🗄️', count: '8 Books', desc: 'Relational Algebra, SQL, B+ Trees, ACID, Recovery' },
    { name: 'Computer Networks', icon: '🌐', count: '9 Books', desc: 'OSI 7 Layers, TCP/IP, Congestion Control, Routing Protocols' },
    { name: 'Machine Learning & AI', icon: '🤖', count: '12 Books', desc: 'Deep Learning, Neural Networks, Reinforcement Learning' },
    { name: 'Computer Systems & Architecture', icon: '⚙️', count: '7 Books', desc: 'Instruction Sets, Pipelining, Cache Hierarchies' }
  ];

  return (
    <div className="relative w-full space-y-24">
      {/* 1. HERO SECTION WITH 3D CANVAS */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden rounded-3xl mx-2 sm:mx-6 border border-purple-500/20 bg-[#050814] shadow-2xl">
        {/* 3D Background Engine */}
        <ThreeDHero />

        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8 pointer-events-auto">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-mono backdrop-blur-md shadow-lg shadow-purple-900/30">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>AI-Powered Academic Intelligence</span>
            <span className="text-purple-400">•</span>
            <span className="text-slate-300">University Syllabus Matching</span>
          </div>

          {/* Main Title & Slogan */}
          <div className="space-y-4">
            <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-tight sm:leading-none">
              The right book.{' '}
              <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400">
                For the right learner.
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-light leading-relaxed">
              LEXORA analyzes your university course syllabus, learning objectives, and current level to recommend the most optimal textbooks with 100% explainable mathematical rigor.
            </p>
          </div>

          {/* Quick Start Search & CTA */}
          <form onSubmit={handleQuickSubmit} className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-2.5 p-2 rounded-2xl glass-panel border border-purple-500/30 bg-[#0c1124]/80 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center gap-2.5 px-3 py-2 w-full text-slate-300">
              <Search className="w-5 h-5 text-purple-400 flex-shrink-0" />
              <input
                type="text"
                value={quickSearch}
                onChange={e => setQuickSearch(e.target.value)}
                placeholder="Enter subject (e.g. Algorithms, Operating Systems, Machine Learning)..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none"
                id="hero-quick-search-input"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto py-3 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-purple-600/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] flex-shrink-0"
              id="btn-hero-find-books"
            >
              <Compass className="w-4 h-4" />
              <span>Find My Book</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* 1-Click Fast University Presets */}
          <div className="pt-2">
            <p className="text-xs text-slate-400 mb-2">Or test 1-click university syllabus presets:</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SAMPLE_SYLLABI.map(preset => (
                <button
                  key={preset.id}
                  onClick={() => onStartWizard({ subject: preset.subject, syllabusId: preset.id, level: preset.level })}
                  className="px-3 py-1.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 text-purple-200 text-xs font-mono transition-all flex items-center gap-1.5 hover:scale-105"
                  id={`btn-hero-preset-${preset.courseCode}`}
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{preset.courseCode} ({preset.subject.split('&')[0]})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 4-PILLAR EXPLAINABLE ALGORITHM SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            Transparent Scoring Breakdown
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight">
            How LEXORA Matches You to the Right Book
          </h2>
          <p className="text-sm text-slate-400">
            Unlike generic book ratings, our multi-dimensional ranking algorithm calculates a deterministic composite score tailored strictly to your academic journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Pillar 1 */}
          <div className="p-6 rounded-2xl glass-panel border border-purple-500/20 bg-[#0a0f20]/60 space-y-4 hover:border-purple-500/40 transition">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300 flex items-center justify-center font-heading font-extrabold text-lg">
                40%
              </div>
              <span className="text-xs font-mono text-purple-400 px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800/60">Primary Weight</span>
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">Syllabus & Topic Match</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Extracts key topics and lecture units from your university syllabus PDF, verifying chapter-level coverage and keyword overlap.
              </p>
            </div>
            <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-slate-800">
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-purple-400" /> Chapter Mapping</li>
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-purple-400" /> Missing Topic Detection</li>
            </ul>
          </div>

          {/* Pillar 2 */}
          <div className="p-6 rounded-2xl glass-panel border border-purple-500/20 bg-[#0a0f20]/60 space-y-4 hover:border-purple-500/40 transition">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 flex items-center justify-center font-heading font-extrabold text-lg">
                25%
              </div>
              <span className="text-xs font-mono text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/80 border border-indigo-800/60">Goal Fit</span>
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">Learning Purpose</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Adapts to whether you need high-density midterm exam practice, intuitive visual explanations, or deep mathematical rigor.
              </p>
            </div>
            <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-slate-800">
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Exam Questions vs Proofs</li>
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Quick Revision Focus</li>
            </ul>
          </div>

          {/* Pillar 3 */}
          <div className="p-6 rounded-2xl glass-panel border border-purple-500/20 bg-[#0a0f20]/60 space-y-4 hover:border-purple-500/40 transition">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-cyan-600/20 border border-cyan-500/40 text-cyan-300 flex items-center justify-center font-heading font-extrabold text-lg">
                20%
              </div>
              <span className="text-xs font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">Difficulty</span>
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">Student Level Adapt</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Prevents beginners from drowning in overly dense graduate texts while ensuring advanced students get the necessary theoretical depth.
              </p>
            </div>
            <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-slate-800">
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Beginner to Advanced</li>
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Prerequisite Calibration</li>
            </ul>
          </div>

          {/* Pillar 4 */}
          <div className="p-6 rounded-2xl glass-panel border border-purple-500/20 bg-[#0a0f20]/60 space-y-4 hover:border-purple-500/40 transition">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-heading font-extrabold text-lg">
                15%
              </div>
              <span className="text-xs font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/60">Quality</span>
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">Academic Usefulness</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Incorporates verified university faculty reviews, benchmark problem quality, and global student adoption rates.
              </p>
            </div>
            <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-slate-800">
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Faculty Endorsements</li>
              <li className="flex items-center gap-1.5 text-slate-300"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Peer Evaluation Vector</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SUBJECTS BROWSER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-purple-400 text-xs font-mono mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              Academic Curricula
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              Explore by Academic Subject
            </h2>
          </div>
          <button
            onClick={() => onStartWizard()}
            className="text-xs text-purple-300 hover:text-purple-200 flex items-center gap-1 font-semibold group"
          >
            <span>Launch Recommendation Wizard</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {academicSubjects.map((sub, idx) => (
            <div
              key={idx}
              onClick={() => onExploreSubject(sub.name)}
              className="p-5 rounded-2xl glass-panel border border-purple-500/20 bg-[#0c1224]/70 hover:bg-[#121933] hover:border-purple-500/40 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              id={`card-subject-${idx}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{sub.icon}</span>
                  <span className="text-xs font-mono text-purple-300 px-2 py-0.5 rounded-full bg-purple-950/80 border border-purple-800">
                    {sub.count}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg text-white group-hover:text-purple-300 transition">
                  {sub.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">
                  {sub.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-purple-400 font-medium">
                <span>Find matching books</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED BOOKS & 3D SHELF SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="p-6 sm:p-10 rounded-3xl glass-panel border border-purple-500/30 bg-[#080d1c] shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-8">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-cyan-400 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Academic Classics
              </div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                Interactive 3D Study Shelf
              </h2>
              <p className="text-xs text-slate-400">
                Explore the highest-rated computer science & engineering textbooks analyzed across university curricula worldwide.
              </p>
            </div>
            <button
              onClick={() => onStartWizard()}
              className="py-2.5 px-5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-lg shadow-purple-600/30 flex items-center gap-2 transition"
            >
              <Compass className="w-4 h-4" />
              <span>Start Custom Recommendation</span>
            </button>
          </div>

          {/* 3D Bookshelf Component */}
          <div className="mb-8">
            <Bookshelf3D books={featuredBooks} onSelectBook={onSelectBook} />
          </div>

          {/* Featured Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredBooks.map(book => (
              <div
                key={book.id}
                onClick={() => onSelectBook(book)}
                className="p-4 rounded-xl bg-[#0e1428] border border-purple-500/20 hover:border-purple-500/50 transition cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                      {book.difficultyLevel}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-bold">{book.rating}</span>
                    </div>
                  </div>
                  <h4 className="font-heading font-bold text-sm text-white group-hover:text-purple-300 transition line-clamp-2">
                    {book.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1">by {book.author}</p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{book.pageCount} pages</span>
                  <span className="text-cyan-400 font-semibold group-hover:underline">Inspect 3D &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STUDENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
            Trusted by Top Computer Science Learners
          </h2>
          <p className="text-xs text-slate-400">
            Real feedback from students optimizing their semester course performance with LEXORA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl glass-panel border border-purple-500/20 bg-[#0a0f22]/70 space-y-3">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed">
              &ldquo;I was overwhelmed preparing for my Algorithms midterm. LEXORA parsed my university syllabus and guided me straight to CLRS chapters 15 & 16. Scored in the top 5% of my class.&rdquo;
            </p>
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-purple-600/30 border border-purple-400 flex items-center justify-center text-purple-200 font-bold text-xs">
                AR
              </div>
              <div>
                <p className="text-xs font-bold text-white">Alex Rivera</p>
                <p className="text-[10px] text-purple-300 font-mono">MIT EECS • Junior</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-purple-500/20 bg-[#0a0f22]/70 space-y-3">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed">
              &ldquo;The book comparison matrix saved me hours. Comparing OSTEP against Silberschatz side-by-side with code language and concurrency problem sets made my choice effortless.&rdquo;
            </p>
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-cyan-600/30 border border-cyan-400 flex items-center justify-center text-cyan-200 font-bold text-xs">
                SL
              </div>
              <div>
                <p className="text-xs font-bold text-white">Sarah Lin</p>
                <p className="text-[10px] text-cyan-300 font-mono">UC Berkeley CS • Sophomore</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-purple-500/20 bg-[#0a0f22]/70 space-y-3">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed">
              &ldquo;The personalized 4-week reading path broke down Database Systems into actionable weekly milestones. The PDF syllabus extraction is lightning fast and spot-on.&rdquo;
            </p>
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-indigo-600/30 border border-indigo-400 flex items-center justify-center text-indigo-200 font-bold text-xs">
                DK
              </div>
              <div>
                <p className="text-xs font-bold text-white">David Kim</p>
                <p className="text-[10px] text-indigo-300 font-mono">CMU CS • Senior</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-900/60 via-indigo-900/50 to-[#0c1228] border border-purple-500/30 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white">
              Ready to find the definitive book for your course?
            </h2>
            <p className="text-sm text-slate-300">
              Upload your syllabus or choose your academic level to get instant, explainable recommendations.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => onStartWizard()}
                className="w-full sm:w-auto py-3 px-8 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-purple-600/40 flex items-center justify-center gap-2 transition hover:scale-105"
                id="btn-bottom-start-wizard"
              >
                <Compass className="w-4 h-4" />
                <span>Launch LEXORA Recommendation Wizard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

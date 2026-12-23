import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  FileText,
  Upload,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Layers,
  BookOpen,
  Check,
  FileCode,
  School,
  GraduationCap,
  Search,
  BookMarked,
  Cpu,
  Flame,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';
import {
  RecommendationRequest,
  RecommendationResponse,
  LearningPurpose,
  StudentLevel,
  SyllabusPreset,
  StudyQuery,
  InstitutionCategory,
  StudyHelpGoal,
  StudyResultsResponse
} from '../types';
import { api } from '../services/api';
import { SAMPLE_SYLLABI } from '../data/sampleSyllabi';
import { CURATED_ENTRIES, generateVerifiedFallbackSearch } from '../data/verifiedLearningSources';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';

interface FindBooksPageProps {
  initialQuery?: Partial<RecommendationRequest>;
  onRecommendationsReady: (results: RecommendationResponse, studyResults?: StudyResultsResponse) => void;
}

const COMMON_STUDY_TOPICS = [
  'Data Structures',
  'Physics',
  'DBMS',
  'Thermodynamics',
  'Machine Learning',
  'English Grammar',
  'Mathematics',
  'Operating Systems',
  'Computer Networks'
];

const INSTITUTION_OPTIONS: { id: InstitutionCategory; title: string; desc: string; icon: string }[] = [
  {
    id: 'university',
    title: 'University / College',
    desc: 'Higher education institutions, engineering colleges, and central universities.',
    icon: '🏛️'
  },
  {
    id: 'cbse',
    title: 'CBSE',
    desc: 'Central Board of Secondary Education curriculum and NCERT standards.',
    icon: '🏫'
  },
  {
    id: 'up_board',
    title: 'UP Board',
    desc: 'Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP) curriculum.',
    icon: '📜'
  },
  {
    id: 'other_board',
    title: 'Other Board',
    desc: 'ICSE, State Boards (Maharashtra, Tamil Nadu, Karnataka, etc.), or International Boards.',
    icon: '🌍'
  },
  {
    id: 'independent',
    title: 'Independent / Self Study',
    desc: 'Self-directed learning, professional upskilling, or general intellectual interest.',
    icon: '💡'
  }
];

const INSTITUTION_SUGGESTIONS = [
  'AKTU',
  'Delhi University',
  'IIT',
  'CBSE',
  'UP Board',
  'ICSE',
  'Anna University',
  'VTU',
  'Other'
];

const CLASS_SEMESTER_SUGGESTIONS = [
  'Class 10',
  'Class 12',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Semester 1',
  'Semester 3',
  'Semester 7',
  'Not applicable'
];

const HELP_GOAL_OPTIONS: { id: StudyHelpGoal; title: string; desc: string; icon: string }[] = [
  {
    id: 'learn',
    title: 'Learn this topic from scratch',
    desc: 'Comprehensive, intuitive foundations with zero prerequisite assumptions.',
    icon: '🌱'
  },
  {
    id: 'exam_prep',
    title: 'Prepare for an exam',
    desc: 'High-yield scoring topics, university syllabus focus, and standard problem proofs.',
    icon: '📝'
  },
  {
    id: 'revise',
    title: 'Quick revision',
    desc: 'Formula cheat sheets, key theorems, and concise summary notes.',
    icon: '⚡'
  },
  {
    id: 'practice',
    title: 'Practice questions / problems',
    desc: 'Graded exercises, numerical problem sets, and code implementations.',
    icon: '🧩'
  },
  {
    id: 'pyq',
    title: 'Previous year questions (PYQs)',
    desc: 'Past examination question blueprints and repetitive exam patterns.',
    icon: '📋'
  },
  {
    id: 'resources',
    title: 'Best learning resources (books, websites, notes)',
    desc: 'Hand-picked authoritative websites, official documentation, and textbooks.',
    icon: '📚'
  },
  {
    id: 'everything',
    title: 'Everything related to this topic',
    desc: 'Complete 360° overview: learning sources, curated videos, quick notes, and books.',
    icon: '🌟'
  }
];

export const FindBooksPage: React.FC<FindBooksPageProps> = ({
  initialQuery,
  onRecommendationsReady
}) => {
  const { user } = useAuth();
  const { showToast } = useLibrary();

  // 4-Step Wizard State
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 1: Subject / Topic
  const [subjectOrTopic, setSubjectOrTopic] = useState<string>(initialQuery?.subject || '');

  // Step 2: Institution
  const [institutionType, setInstitutionType] = useState<InstitutionCategory>('university');
  const [institutionName, setInstitutionName] = useState<string>('');

  // Step 3: Class / Year / Semester
  const [classOrYearOrSemester, setClassOrYearOrSemester] = useState<string>('');

  // Step 4: Help Goal
  const [helpGoal, setHelpGoal] = useState<StudyHelpGoal>('learn');

  // Optional Syllabus State
  const [showSyllabusSection, setShowSyllabusSection] = useState<boolean>(false);
  const [uploadMode, setUploadMode] = useState<'preset' | 'file' | 'text'>('preset');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('');
  const [syllabusFile, setSyllabusFile] = useState<File | null>(null);
  const [syllabusText, setSyllabusText] = useState<string>('');
  const [extractedTopics, setExtractedTopics] = useState<string[]>([]);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);

  // Loading indicator
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Map user selections to purpose & level for textbook engine compatibility
  const mapGoalToPurpose = (goal: StudyHelpGoal): LearningPurpose => {
    switch (goal) {
      case 'exam_prep':
      case 'pyq':
        return 'Exam Preparation';
      case 'revise':
        return 'Quick Revision';
      case 'learn':
        return 'Beginner Learning';
      case 'practice':
        return 'Exam Preparation';
      case 'resources':
      case 'everything':
      default:
        return 'Deep Understanding';
    }
  };

  const mapClassToLevel = (cls: string): StudentLevel => {
    const cLower = cls.toLowerCase();
    if (cLower.includes('10') || cLower.includes('beginner') || cLower.includes('1st year') || cLower.includes('sem 1')) {
      return 'Beginner';
    }
    if (cLower.includes('4th') || cLower.includes('advanced') || cLower.includes('sem 7') || cLower.includes('sem 8')) {
      return 'Advanced';
    }
    return 'Intermediate';
  };

  // Handle File Upload (PDF / TXT)
  const handleFileUpload = async (file: File) => {
    setSyllabusFile(file);
    setIsExtracting(true);
    try {
      const res = await api.uploadSyllabus({ file });
      setExtractedTopics(res.extractedTopics);
      setSyllabusText(res.fullText);
      showToast(`Extracted ${res.topicsCount} syllabus topics from ${file.name}`);
    } catch (err: any) {
      showToast(err.message || 'Failed to parse syllabus file');
    } finally {
      setIsExtracting(false);
    }
  };

  // Handle Text Paste Extraction
  const handleTextExtract = async () => {
    if (!syllabusText.trim()) return;
    setIsExtracting(true);
    try {
      const res = await api.uploadSyllabus({ text: syllabusText });
      setExtractedTopics(res.extractedTopics);
      showToast(`Extracted ${res.topicsCount} syllabus topics`);
    } catch (err: any) {
      showToast(err.message || 'Parsing failed');
    } finally {
      setIsExtracting(false);
    }
  };

  // Run Recommendation & Resource Discovery Engine
  const handleSubmit = async () => {
    if (!subjectOrTopic.trim()) {
      showToast('Please enter what you want to study.');
      setCurrentStep(1);
      return;
    }

    setIsGenerating(true);
    try {
      const studyQuery: StudyQuery = {
        subjectOrTopic: subjectOrTopic.trim(),
        institutionType,
        institutionName: institutionName.trim() || undefined,
        classOrYearOrSemester: classOrYearOrSemester.trim() || 'Not applicable',
        helpGoal,
        syllabusText: syllabusText.trim() || undefined
      };

      // 1. Fetch live curated & verified study resources with safe fallback
      let studyResults: StudyResultsResponse;
      try {
        studyResults = await api.searchStudyResources(studyQuery);
      } catch (searchErr) {
        console.warn('API study search fallback triggered:', searchErr);
        const matching = CURATED_ENTRIES.find(entry => entry.matcher(studyQuery)) || CURATED_ENTRIES[0];
        studyResults = {
          query: studyQuery,
          bestSources: matching.bestSources,
          relevantVideos: matching.videos,
          quickInfo: matching.quickInfo,
          fallbackSearchUrls: generateVerifiedFallbackSearch(studyQuery)
        };
      }

      // 2. Fetch matched academic textbooks with safe fallback
      const recRequest: RecommendationRequest = {
        subject: subjectOrTopic.trim(),
        purpose: mapGoalToPurpose(helpGoal),
        level: mapClassToLevel(classOrYearOrSemester),
        syllabusText: syllabusText.trim() || undefined,
        syllabusId: uploadMode === 'preset' && selectedPresetId ? selectedPresetId : undefined,
        userId: user?.id || 'usr-demo-01'
      };

      let recResults: RecommendationResponse;
      try {
        recResults = await api.getRecommendations(recRequest);
      } catch {
        // Create fallback recommendation response if books engine throws
        recResults = {
          query: recRequest,
          extractedSyllabusTopics: extractedTopics.length > 0 ? extractedTopics : [subjectOrTopic],
          recommendations: [],
          totalAnalyzed: 0,
          algorithmWeights: { syllabusMatch: 0.4, purposeMatch: 0.25, levelMatch: 0.2, quality: 0.15 },
          processingTimeMs: 120
        };
      }

      onRecommendationsReady(recResults, studyResults);
    } catch (err: any) {
      console.error('Submission error:', err);
      showToast(err.message || 'Failed to search study resources');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Wizard Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive Learning Discovery</span>
        </div>
        <h1 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
          Find the Right Learning Resources
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Tell us what you want to study. We'll identify official learning portals, top video lectures, and recommended textbooks tailored to your exact curriculum.
        </p>

        {/* 4-Step Progress Tracker */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 pt-4 max-w-lg mx-auto">
          {[
            { step: 1, label: 'Topic' },
            { step: 2, label: 'Institution' },
            { step: 3, label: 'Class / Sem' },
            { step: 4, label: 'Help Goal' }
          ].map(s => {
            const isActive = currentStep === s.step;
            const isCompleted = currentStep > s.step;
            return (
              <div
                key={s.step}
                onClick={() => setCurrentStep(s.step)}
                className={`flex items-center gap-1.5 sm:gap-2 cursor-pointer transition ${
                  isActive ? 'text-purple-300' : isCompleted ? 'text-cyan-400' : 'text-slate-600'
                }`}
                id={`wizard-step-tracker-${s.step}`}
              >
                <div
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition border ${
                    isActive
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/30'
                      : isCompleted
                      ? 'bg-cyan-950/80 border-cyan-500 text-cyan-300'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : s.step}
                </div>
                <span className="text-xs font-medium hidden sm:inline">{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Wizard Card Container */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/20 bg-[#080d1e]/90 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* STEP 1: WHAT DO YOU WANT TO STUDY? */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Step 1 of 4</span>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-white mt-1">
                What do you want to study?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Enter any subject, course, or specific topic you are currently learning.
              </p>
            </div>

            {/* Large Search Box */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <Search className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
              </div>
              <input
                type="text"
                autoFocus
                value={subjectOrTopic}
                onChange={e => setSubjectOrTopic(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && subjectOrTopic.trim()) {
                    setCurrentStep(2);
                  }
                }}
                placeholder="e.g., Data Structures, Physics, DBMS, Thermodynamics, Machine Learning..."
                className="w-full pl-12 sm:pl-14 pr-4 py-4 sm:py-5 rounded-2xl bg-[#060914] border-2 border-purple-500/40 text-base sm:text-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition shadow-inner"
                id="input-study-topic"
              />
              {subjectOrTopic && (
                <button
                  onClick={() => setSubjectOrTopic('')}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Quick Example Chips */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Popular Subjects & Topics:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {COMMON_STUDY_TOPICS.map(item => {
                  const isSelected = subjectOrTopic.toLowerCase() === item.toLowerCase();
                  return (
                    <button
                      key={item}
                      onClick={() => setSubjectOrTopic(item)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition border flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-purple-600/30 border-purple-400 text-white shadow-md shadow-purple-500/20'
                          : 'bg-[#090e20] border-slate-800 text-slate-300 hover:border-purple-500/40 hover:bg-[#0e1530]'
                      }`}
                      id={`chip-topic-${item.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <span>{item}</span>
                      {isSelected && <Check className="w-3 h-3 text-purple-300" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: UNIVERSITY, BOARD, OR INDEPENDENT */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Step 2 of 4</span>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-white mt-1">
                Are you studying under a university, board, or independently?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                This helps us prioritize official textbooks, syllabi, and board-specific questions.
              </p>
            </div>

            {/* Option Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {INSTITUTION_OPTIONS.map(opt => {
                const isSelected = institutionType === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => {
                      setInstitutionType(opt.id);
                      if (opt.id === 'cbse' && !institutionName) setInstitutionName('CBSE');
                      if (opt.id === 'up_board' && !institutionName) setInstitutionName('UP Board');
                    }}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition flex flex-col justify-between ${
                      isSelected
                        ? 'bg-purple-600/30 border-purple-400 shadow-lg shadow-purple-500/20 text-white'
                        : 'bg-[#0a0e1c] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-[#10162c]'
                    }`}
                    id={`btn-institution-${opt.id}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">{opt.icon}</span>
                        {isSelected && <Check className="w-4 h-4 text-purple-300" />}
                      </div>
                      <h3 className="font-heading font-bold text-sm text-white mb-1">{opt.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{opt.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Specific Name Input */}
            <div className="p-4 rounded-2xl bg-[#060914] border border-slate-800 space-y-3">
              <label className="block text-xs font-medium text-slate-300">
                Specify your university or board name (optional):
              </label>
              <input
                type="text"
                value={institutionName}
                onChange={e => setInstitutionName(e.target.value)}
                placeholder="e.g., AKTU, Delhi University, IIT, CBSE, UP Board, ICSE, Other..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#090e20] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
                id="input-institution-name"
              />

              {/* Quick suggestions */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {INSTITUTION_SUGGESTIONS.map(sug => (
                  <button
                    key={sug}
                    onClick={() => setInstitutionName(sug)}
                    className="px-2.5 py-1 rounded-lg text-xs bg-slate-900 hover:bg-purple-950/60 border border-slate-800 hover:border-purple-500/40 text-slate-400 hover:text-white transition"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: CLASS, YEAR, OR SEMESTER */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Step 3 of 4</span>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-white mt-1">
                What is your class, year, or semester?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Flexible for both school and college students, or self-paced learners.
              </p>
            </div>

            {/* Input Field */}
            <div className="space-y-3">
              <input
                type="text"
                value={classOrYearOrSemester}
                onChange={e => setClassOrYearOrSemester(e.target.value)}
                placeholder="Type your class, year, or semester (e.g. Class 12, Semester 3, 2nd Year)..."
                className="w-full px-4 py-3 rounded-xl bg-[#060914] border border-purple-500/30 text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
                id="input-class-semester"
              />

              {/* Quick Suggestion Chips */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400">Quick Select:</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                  {CLASS_SEMESTER_SUGGESTIONS.map(opt => {
                    const isSelected = classOrYearOrSemester.toLowerCase() === opt.toLowerCase();
                    return (
                      <button
                        key={opt}
                        onClick={() => setClassOrYearOrSemester(opt)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-center transition border ${
                          isSelected
                            ? 'bg-purple-600/30 border-purple-400 text-white shadow-md shadow-purple-500/20'
                            : 'bg-[#0a0e1c] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-[#10162c]'
                        }`}
                        id={`btn-class-opt-${opt.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: WHAT EXACTLY DO YOU WANT HELP WITH? */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Step 4 of 4</span>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-white mt-1">
                What exactly do you want help with?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Choose the primary assistance you require for <span className="text-purple-300 font-semibold">{subjectOrTopic || 'your topic'}</span>.
              </p>
            </div>

            {/* Goal Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HELP_GOAL_OPTIONS.map(g => {
                const isSelected = helpGoal === g.id;
                return (
                  <div
                    key={g.id}
                    onClick={() => setHelpGoal(g.id)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition flex flex-col justify-between ${
                      isSelected
                        ? 'bg-purple-600/30 border-purple-400 shadow-lg shadow-purple-500/20 text-white'
                        : 'bg-[#0a0e1c] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-[#10162c]'
                    }`}
                    id={`btn-help-goal-${g.id}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{g.icon}</span>
                          <span className="font-heading font-bold text-sm text-white">{g.title}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-purple-300" />}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed pl-7">{g.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional Course Syllabus Accordion */}
            <div className="border border-slate-800 rounded-2xl overflow-hidden bg-[#060914]">
              <button
                type="button"
                onClick={() => setShowSyllabusSection(!showSyllabusSection)}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-900/50 transition"
                id="btn-toggle-optional-syllabus"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Add course syllabus or PDF (Optional)
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
                    Not required
                  </span>
                </div>
                {showSyllabusSection ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {showSyllabusSection && (
                <div className="p-4 border-t border-slate-800 space-y-4">
                  <p className="text-xs text-slate-400">
                    Syllabus upload is completely optional. If provided, LEXORA calculates mathematical chapter coverage scores for each recommended book.
                  </p>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setUploadMode('preset')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        uploadMode === 'preset' ? 'bg-purple-900/40 border-purple-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      University Presets
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMode('file')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        uploadMode === 'file' ? 'bg-purple-900/40 border-purple-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      Upload PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMode('text')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        uploadMode === 'text' ? 'bg-purple-900/40 border-purple-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      Paste Topics
                    </button>
                  </div>

                  {uploadMode === 'preset' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SAMPLE_SYLLABI.map(p => (
                        <div
                          key={p.id}
                          onClick={() => {
                            setSelectedPresetId(p.id);
                            setSyllabusText(p.sampleText);
                            setExtractedTopics(p.topics);
                            showToast(`Loaded ${p.courseCode} syllabus`);
                          }}
                          className={`p-2.5 rounded-lg border text-xs cursor-pointer ${
                            selectedPresetId === p.id
                              ? 'bg-purple-900/40 border-purple-400 text-white'
                              : 'bg-slate-900/60 border-slate-800 text-slate-300'
                          }`}
                        >
                          <div className="font-semibold">{p.title}</div>
                          <div className="text-[11px] text-slate-400">{p.university} • {p.courseCode}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {uploadMode === 'file' && (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="p-6 border-2 border-dashed border-slate-700 hover:border-purple-400 rounded-xl text-center cursor-pointer transition bg-slate-950/40"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept=".pdf,.txt"
                        className="hidden"
                        onChange={e => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(file);
                        }}
                      />
                      <Upload className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-xs text-white font-medium">Click to upload syllabus file (PDF or TXT)</p>
                      <p className="text-[11px] text-slate-500 mt-1">Up to 15MB</p>
                      {syllabusFile && (
                        <p className="text-xs text-cyan-400 mt-2">Selected: {syllabusFile.name}</p>
                      )}
                    </div>
                  )}

                  {uploadMode === 'text' && (
                    <div className="space-y-2">
                      <textarea
                        rows={3}
                        value={syllabusText}
                        onChange={e => setSyllabusText(e.target.value)}
                        placeholder="Paste syllabus modules, topics, or course outline here..."
                        className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-400"
                      />
                      <button
                        type="button"
                        onClick={handleTextExtract}
                        disabled={isExtracting || !syllabusText.trim()}
                        className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold disabled:opacity-50"
                      >
                        {isExtracting ? 'Extracting Topics...' : 'Extract Topics'}
                      </button>
                    </div>
                  )}

                  {(extractedTopics || []).length > 0 && (
                    <div className="p-2.5 rounded-lg bg-purple-950/30 border border-purple-500/30 text-xs">
                      <span className="text-purple-300 font-semibold">{(extractedTopics || []).length} topics extracted: </span>
                      <span className="text-slate-300">{(extractedTopics || []).slice(0, 6).join(', ')}{(extractedTopics?.length || 0) > 6 ? '...' : ''}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Wizard Navigation Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800/80">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs sm:text-sm font-semibold transition border border-slate-800"
              id="btn-wizard-back"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={() => {
                if (currentStep === 1 && !subjectOrTopic.trim()) {
                  showToast('Please enter what you want to study.');
                  return;
                }
                setCurrentStep(currentStep + 1);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-semibold transition shadow-lg shadow-purple-600/30"
              id="btn-wizard-next"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isGenerating || !subjectOrTopic.trim()}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs sm:text-sm font-bold transition shadow-xl shadow-purple-600/40 disabled:opacity-50"
              id="btn-wizard-submit"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Scanning Educational Portals...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  <span>Discover Best Learning Sources</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

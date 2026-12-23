export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type StudentLevel = DifficultyLevel;

export type LearningPurpose =
  | 'Exam Preparation'
  | 'Deep Understanding'
  | 'Quick Revision'
  | 'Teaching'
  | 'Beginner Learning'
  | 'Advanced Study'
  | 'Research / Reference';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  edition: string;
  coverImage: string;
  coverColor: string;
  accentColor: string;
  description: string;
  subjects: string[];
  topics: string[];
  difficultyLevel: DifficultyLevel;
  purposeTags: LearningPurpose[];
  syllabusTopics: string[];
  pageCount: number;
  publicationYear: number;
  rating: number;
  reviewsCount: number;
  // Scores out of 100
  practiceScore: number;
  conceptScore: number;
  examScore: number;
  beginnerScore: number;
  advancedScore: number;
  pros: string[];
  cons: string[];
  strengths?: string[];
  weaknesses?: string[];
  prerequisites?: string[];
  tableOfContents: string[];
  codeLanguage?: string;
  amazonUrl?: string;
  sampleChapterUrl?: string;
}

export interface RecommendationRequest {
  subject: string;
  purpose: LearningPurpose;
  level: DifficultyLevel;
  syllabusText?: string;
  syllabusFileName?: string;
  syllabusId?: string;
  userId?: string;
  customWeights?: {
    syllabusMatch: number;
    purposeMatch: number;
    levelMatch: number;
    quality: number;
  };
}

export interface MatchScoreBreakdown {
  contentMatch: number; // 0-100
  syllabusMatch: number; // 0-100
  purposeMatch: number; // 0-100
  levelMatch: number; // 0-100
  qualityScore: number; // 0-100
  overallScore: number; // 0-100
}

export interface BookRecommendation {
  rank: number;
  book: Book;
  matchScores: MatchScoreBreakdown;
  explanation: string;
  matchedSyllabusTopics: string[];
  unmatchedSyllabusTopics: string[];
  bestFor: string[];
  personalizedNote?: string;
}

export interface RecommendationResponse {
  query: RecommendationRequest;
  extractedSyllabusTopics: string[];
  recommendations: BookRecommendation[];
  totalAnalyzed: number;
  algorithmWeights: {
    syllabusMatch: number;
    purposeMatch: number;
    levelMatch: number;
    quality: number;
  };
  processingTimeMs: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferredLevel: DifficultyLevel;
  preferredPurpose: LearningPurpose;
  preferredSubjects: string[];
  institution?: string;
  major?: string;
  token?: string;
  createdAt: string;
}

export type LibraryStatus = 'saved' | 'reading' | 'completed' | 'favorites';

export interface LibraryItem {
  id: string;
  userId: string;
  bookId: string;
  book: Book;
  status: LibraryStatus;
  userRating?: number;
  notes?: string;
  progressPercent: number;
  currentChapter?: string;
  addedAt: string;
  updatedAt: string;
}

export interface ReadingPathMilestone {
  id: string;
  title: string;
  chapterReference: string;
  topics: string[];
  practiceGoal: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  estimatedHours: number;
}
export type ReadingMilestone = ReadingPathMilestone;

export interface ReadingPathWeek {
  weekNumber: number;
  title: string;
  focus: string;
  milestones: ReadingPathMilestone[];
  suggestedBooks: {
    bookId: string;
    title: string;
    chapters: string;
  }[];
}

export interface ReadingPath {
  id: string;
  subject: string;
  purpose: LearningPurpose;
  level: DifficultyLevel;
  syllabusTitle?: string;
  totalWeeks: number;
  weeks: ReadingPathWeek[];
  overallProgress: number; // 0-100
  createdAt: string;
}

export interface FeedbackItem {
  id: string;
  userId?: string;
  bookId?: string;
  recommendationQuery?: {
    subject: string;
    purpose: string;
    level: string;
  };
  isUseful: boolean;
  rating: number; // 1-5
  feedbackText?: string;
  selectedTags: string[];
  createdAt: string;
}

export interface UserPreferences {
  preferredDifficulty: DifficultyLevel;
  preferredLearningPurpose: LearningPurpose;
  previouslySelectedSubjects: string[];
  likedBookIds: string[];
  dislikedBookIds: string[];
  completedBookIds: string[];
  conceptBias: number; // 0-100: prefer conceptual over practice
  weights: {
    syllabusMatch: number;
    purposeMatch: number;
    levelMatch: number;
    quality: number;
  };
}

export interface SyllabusPreset {
  id: string;
  title: string;
  subject: string;
  university: string;
  courseCode: string;
  level: DifficultyLevel;
  topics: string[];
  sampleText: string;
}

// ----------------------------------------------------
// New Guided Learning & Resource Discovery Types
// ----------------------------------------------------

export type InstitutionCategory =
  | 'university'
  | 'cbse'
  | 'up_board'
  | 'other_board'
  | 'independent';

export type StudyHelpGoal =
  | 'learn'
  | 'exam_prep'
  | 'revise'
  | 'practice'
  | 'pyq'
  | 'resources'
  | 'everything';

export interface StudyQuery {
  subjectOrTopic: string;
  institutionType: InstitutionCategory;
  institutionName?: string;
  classOrYearOrSemester: string;
  helpGoal: StudyHelpGoal;
  syllabusText?: string;
}

export type LearningSourceCategory =
  | 'official' // 1. Official university / board / government sources
  | 'institution' // 2. Official educational institutions (IITs, MIT, Stanford)
  | 'platform' // 3. Recognized educational platforms (NPTEL, Khan Academy, GeeksforGeeks)
  | 'reference'; // 4. High-quality reference / learning websites (Python docs, HyperPhysics)

export interface LearningSource {
  id: string;
  sourceType: LearningSourceCategory;
  websiteName: string;
  pageTitle: string;
  explanation: string;
  url: string;
  badgeText: string;
  isVerifiedReal: boolean;
}

export interface EducationalVideo {
  id: string;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  duration?: string;
  description: string;
  videoUrl: string;
  isDirectVideo: boolean;
}

export interface QuickInformation {
  topicTitle: string;
  overview: string;
  importantConcepts: string[];
  keyPoints: string[];
  basicExplanation: string;
  examRelevance?: string;
  sourceLabel: string; // e.g. "AI-generated explanation"
}

export interface StudyResultsResponse {
  query: StudyQuery;
  bestSources: LearningSource[];
  relevantVideos: EducationalVideo[];
  quickInfo: QuickInformation;
  books?: Book[];
  fallbackSearchUrls: {
    googleSearchUrl: string;
    googleScholarUrl: string;
    youtubeSearchUrl: string;
  };
}

export interface AskAiRequest {
  question: string;
  context: StudyQuery;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

export interface AskAiResponse {
  answer: string;
  suggestedFollowUps?: string[];
}

import express from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { SEED_BOOKS } from './src/data/seedBooks';
import { SAMPLE_SYLLABI } from './src/data/sampleSyllabi';
import {
  Book,
  RecommendationRequest,
  BookRecommendation,
  RecommendationResponse,
  MatchScoreBreakdown,
  User,
  LibraryItem,
  FeedbackItem,
  UserPreferences,
  ReadingPath,
  StudyQuery,
  StudyResultsResponse,
  LearningSource,
  EducationalVideo,
  QuickInformation
} from './src/types';
import {
  CURATED_ENTRIES,
  VERIFIED_PORTALS,
  generateVerifiedFallbackSearch
} from './src/data/verifiedLearningSources';

// Configure Multer for PDF/text file uploads (in-memory buffer)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 15 * 1024 * 1024 // 15 MB
  }
});

// Lazy-initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    } catch (err) {
      console.warn('Gemini client init warning:', err);
    }
  }
  return aiClient;
}

// In-Memory Database Stores (with initial Seed Data)
let booksDatabase: Book[] = [...SEED_BOOKS];

let usersDatabase: User[] = [
  {
    id: 'usr-demo-01',
    name: 'Alex Rivera',
    email: 'alex.rivera@university.edu',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    preferredLevel: 'Intermediate',
    preferredPurpose: 'Exam Preparation',
    preferredSubjects: ['Data Structures & Algorithms', 'Operating Systems', 'Database Management Systems'],
    institution: 'MIT EECS / CS Dept',
    major: 'Computer Science & Engineering',
    createdAt: new Date().toISOString()
  }
];

let libraryDatabase: LibraryItem[] = [
  {
    id: 'lib-001',
    userId: 'usr-demo-01',
    bookId: 'clrs-intro-algorithms',
    book: SEED_BOOKS.find(b => b.id === 'clrs-intro-algorithms')!,
    status: 'reading',
    progressPercent: 42,
    currentChapter: 'Chapter 16: Greedy Algorithms',
    notes: 'Focusing on Dynamic Programming & Amortized Analysis for Midterm 2.',
    userRating: 5,
    addedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'lib-002',
    userId: 'usr-demo-01',
    bookId: 'ostep-three-easy-pieces',
    book: SEED_BOOKS.find(b => b.id === 'ostep-three-easy-pieces')!,
    status: 'saved',
    progressPercent: 15,
    currentChapter: 'Chapter 5: Process API',
    notes: 'Recommended for concurrency and virtual memory projects.',
    addedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'lib-003',
    userId: 'usr-demo-01',
    bookId: 'grokking-algorithms',
    book: SEED_BOOKS.find(b => b.id === 'grokking-algorithms')!,
    status: 'completed',
    progressPercent: 100,
    currentChapter: 'Complete',
    notes: 'Phenomenal visual introduction to BFS and Quicksort!',
    userRating: 5,
    addedAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let feedbackDatabase: FeedbackItem[] = [
  {
    id: 'fb-001',
    userId: 'usr-demo-01',
    bookId: 'clrs-intro-algorithms',
    recommendationQuery: {
      subject: 'Data Structures & Algorithms',
      purpose: 'Exam Preparation',
      level: 'Intermediate'
    },
    isUseful: true,
    rating: 5,
    feedbackText: 'Accurately matched our university algorithm syllabus. The chapter breakdown helped me focus directly on graph algorithms.',
    selectedTags: ['Highly Accurate', 'Syllabus Aligned', 'Great Problem Sets'],
    createdAt: new Date().toISOString()
  }
];

let userPreferencesStore: Record<string, UserPreferences> = {
  'usr-demo-01': {
    preferredDifficulty: 'Intermediate',
    preferredLearningPurpose: 'Exam Preparation',
    previouslySelectedSubjects: ['Data Structures & Algorithms', 'Operating Systems', 'Database Management Systems'],
    likedBookIds: ['clrs-intro-algorithms', 'ostep-three-easy-pieces', 'kurose-ross-computer-networking'],
    dislikedBookIds: [],
    completedBookIds: ['grokking-algorithms'],
    conceptBias: 45,
    weights: {
      syllabusMatch: 0.40,
      purposeMatch: 0.25,
      levelMatch: 0.20,
      quality: 0.15
    }
  }
};

// Reading Path Store
let readingPathsStore: Record<string, ReadingPath> = {};

// Helper: Extract key terms and topics from raw syllabus text or PDF buffer
function extractSyllabusTopics(text: string): string[] {
  if (!text || text.trim().length === 0) return [];

  const lower = text.toLowerCase();
  const knownKeywords = [
    // DSA
    'asymptotic analysis', 'big-o', 'divide and conquer', 'master theorem', 'sorting', 'searching',
    'quicksort', 'mergesort', 'heapsort', 'binary search tree', 'red-black tree', 'avl tree',
    'hash table', 'hashing', 'graph', 'bfs', 'dfs', 'dijkstra', 'bellman-ford', 'shortest path',
    'dynamic programming', 'greedy algorithm', 'network flow', 'np-completeness', 'approximation algorithms',
    // OS
    'process', 'thread', 'concurrency', 'synchronization', 'semaphore', 'mutex', 'deadlock',
    'cpu scheduling', 'round robin', 'virtual memory', 'paging', 'page table', 'tlb', 'page replacement',
    'lru', 'file system', 'inode', 'journaling', 'raid', 'system call',
    // DBMS
    'relational model', 'relational algebra', 'sql', 'normalization', 'bcnf', '3nf', 'er model',
    'b+ tree', 'indexing', 'query optimization', 'transaction', 'acid', 'serializability',
    'concurrency control', 'two-phase locking', 'recovery', 'aries', 'nosql',
    // Networks
    'osi model', 'tcp/ip', 'http', 'dns', 'udp', 'tcp', 'flow control', 'congestion control',
    'routing', 'ip addressing', 'cidr', 'bgp', 'ospf', 'ethernet', 'wifi', 'cryptography', 'tls', 'socket',
    // AI/ML
    'heuristic search', 'a* search', 'minimax', 'alpha-beta', 'csp', 'knowledge representation',
    'bayesian network', 'markov decision process', 'reinforcement learning', 'linear regression',
    'logistic regression', 'svm', 'decision tree', 'random forest', 'neural network', 'cnn', 'rnn',
    'transformer', 'backpropagation', 'gradient descent', 'pca', 'clustering', 'k-means',
    // Architecture & Math
    'risc-v', 'instruction set', 'pipelining', 'datapath', 'cache', 'vector space', 'eigenvalue', 'svd'
  ];

  const matched = new Set<string>();

  for (const kw of knownKeywords) {
    if (lower.includes(kw)) {
      // Capitalize nicely
      const formatted = kw
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      matched.add(formatted);
    }
  }

  // Also extract bulleted lines or unit headers if present
  const lines = text.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^(unit|chapter|week|module|lecture|\d+\.|\*|-)/i.test(trimmed) && trimmed.length > 5 && trimmed.length < 80) {
      const cleaned = trimmed.replace(/^(unit|chapter|week|module|lecture|\d+\.|\*|-|:)\s*/i, '').trim();
      if (cleaned.length > 3 && matched.size < 18) {
        matched.add(cleaned);
      }
    }
  }

  return Array.from(matched);
}

// Recommendation Engine Algorithm
function calculateRecommendationScores(
  book: Book,
  query: RecommendationRequest,
  extractedTopics: string[],
  userPref?: UserPreferences
): { scores: MatchScoreBreakdown; matchedTopics: string[]; unmatchedTopics: string[]; explanation: string; bestFor: string[] } {
  // 1. Content & Subject Match (0 - 100)
  const qSubject = (query.subject || '').toLowerCase();
  const bookSubjects = book.subjects.map(s => s.toLowerCase());
  const bookTopics = book.topics.map(t => t.toLowerCase());

  let subjectMatchScore = 50;
  if (bookSubjects.some(s => s.includes(qSubject) || qSubject.includes(s))) {
    subjectMatchScore = 95;
  } else if (bookTopics.some(t => t.includes(qSubject) || qSubject.includes(t))) {
    subjectMatchScore = 80;
  } else {
    // Check keyword overlaps
    const qWords = qSubject.split(/\s+/).filter(w => w.length > 3);
    const overlap = qWords.filter(w => bookTopics.some(t => t.includes(w)) || book.description.toLowerCase().includes(w));
    subjectMatchScore = overlap.length > 0 ? 65 : 30;
  }

  // 2. Syllabus Match (0 - 100)
  const matchedTopics: string[] = [];
  const unmatchedTopics: string[] = [];

  if (extractedTopics.length > 0) {
    for (const top of extractedTopics) {
      const topLower = top.toLowerCase();
      const isMatched =
        book.syllabusTopics.some(st => st.toLowerCase().includes(topLower) || topLower.includes(st.toLowerCase())) ||
        book.topics.some(bt => bt.toLowerCase().includes(topLower) || topLower.includes(bt.toLowerCase())) ||
        book.tableOfContents.some(toc => toc.toLowerCase().includes(topLower));

      if (isMatched) {
        matchedTopics.push(top);
      } else {
        unmatchedTopics.push(top);
      }
    }
    const matchRatio = matchedTopics.length / Math.max(1, extractedTopics.length);
    var syllabusMatchScore = Math.round(Math.min(99, Math.max(45, matchRatio * 100 + 20)));
  } else {
    // If no syllabus uploaded, estimate from subject alignment
    var syllabusMatchScore = Math.min(96, subjectMatchScore + 2);
  }

  const combinedContentSyllabus = extractedTopics.length > 0
    ? Math.round(syllabusMatchScore * 0.7 + subjectMatchScore * 0.3)
    : subjectMatchScore;

  // 3. Purpose Match (0 - 100)
  let purposeScore = 75;
  const p = query.purpose;

  if (p === 'Exam Preparation') {
    purposeScore = Math.round(book.examScore * 0.7 + book.practiceScore * 0.3);
  } else if (p === 'Deep Understanding') {
    purposeScore = Math.round(book.conceptScore * 0.8 + book.advancedScore * 0.2);
  } else if (p === 'Quick Revision') {
    // Shorter books with high exam scores
    const brevityBonus = book.pageCount < 600 ? 15 : (book.pageCount < 900 ? 5 : -5);
    purposeScore = Math.min(98, Math.round(book.examScore * 0.6 + book.conceptScore * 0.4) + brevityBonus);
  } else if (p === 'Beginner Learning') {
    purposeScore = Math.round(book.beginnerScore * 0.8 + book.conceptScore * 0.2);
  } else if (p === 'Advanced Study' || p === 'Research / Reference') {
    purposeScore = Math.round(book.advancedScore * 0.7 + book.conceptScore * 0.3);
  } else if (p === 'Teaching') {
    purposeScore = Math.round((book.conceptScore + book.examScore + book.practiceScore) / 3);
  }

  // Bonus if purpose is directly in book purposeTags
  if (book.purposeTags.includes(p)) {
    purposeScore = Math.min(99, purposeScore + 5);
  }

  // 4. Level Match (0 - 100)
  let levelScore = 70;
  if (query.level === 'Beginner') {
    levelScore = book.difficultyLevel === 'Beginner' ? 98 : (book.difficultyLevel === 'Intermediate' ? 78 : 50);
  } else if (query.level === 'Intermediate') {
    levelScore = book.difficultyLevel === 'Intermediate' ? 96 : (book.difficultyLevel === 'Beginner' ? 84 : 86);
  } else if (query.level === 'Advanced') {
    levelScore = book.difficultyLevel === 'Advanced' ? 98 : (book.difficultyLevel === 'Intermediate' ? 88 : 60);
  }

  // 5. Book Quality / Usefulness Score (0 - 100)
  const qualityScore = Math.min(99, Math.round((book.rating / 5.0) * 85 + (Math.min(book.reviewsCount, 4000) / 4000) * 14));

  // Configurable Weights (Default: 40% syllabus/content, 25% purpose, 20% level, 15% quality)
  const wSyllabus = query.customWeights?.syllabusMatch ?? userPref?.weights?.syllabusMatch ?? 0.40;
  const wPurpose = query.customWeights?.purposeMatch ?? userPref?.weights?.purposeMatch ?? 0.25;
  const wLevel = query.customWeights?.levelMatch ?? userPref?.weights?.levelMatch ?? 0.20;
  const wQuality = query.customWeights?.quality ?? userPref?.weights?.quality ?? 0.15;

  let overall = Math.round(
    combinedContentSyllabus * wSyllabus +
    purposeScore * wPurpose +
    levelScore * wLevel +
    qualityScore * wQuality
  );

  // User preference personalization adjustment
  if (userPref) {
    if (userPref.likedBookIds.includes(book.id)) {
      overall = Math.min(99, overall + 3);
    }
    if (userPref.conceptBias > 60 && book.conceptScore > 90) {
      overall = Math.min(99, overall + 2);
    }
  }

  const scores: MatchScoreBreakdown = {
    contentMatch: subjectMatchScore,
    syllabusMatch: syllabusMatchScore,
    purposeMatch: purposeScore,
    levelMatch: levelScore,
    qualityScore: qualityScore,
    overallScore: Math.min(99, Math.max(40, overall))
  };

  // Generate deterministic explainable text
  let explanation = '';
  if (extractedTopics.length > 0 && matchedTopics.length > 0) {
    explanation = `Recommended because this book directly covers ${matchedTopics.length} of your uploaded syllabus topics (including ${(matchedTopics || []).slice(0, 3).join(', ')}), scored ${purposeScore}% for ${query.purpose.toLowerCase()}, and fits the ${query.level.toLowerCase()} level curriculum.`;
  } else {
    explanation = `Recommended as a top-tier ${query.level.toLowerCase()} guide for ${query.subject}. Delivers exceptional ${p === 'Exam Preparation' ? 'exam question coverage and problem sets' : 'conceptual depth and foundational proofs'} with a ${scores.overallScore}% overall academic match.`;
  }

  const bestFor: string[] = [...(book.purposeTags || [])];
  if (book.practiceScore >= 90) bestFor.push('Extensive Problem Sets');
  if (book.conceptScore >= 95) bestFor.push('Deep Mathematical Rigor');
  if (book.examScore >= 92) bestFor.push('Midterm & Final Exams');

  return { scores, matchedTopics, unmatchedTopics, explanation, bestFor };
}

// Generate Personalized Reading Path
function buildReadingPath(book: Book, subject: string, purpose: string, level: string): ReadingPath {
  const bTopics = book.topics || [];
  const bSyllabus = book.syllabusTopics || [];

  const weeks = [
    {
      weekNumber: 1,
      title: 'Foundations & Core Principles',
      focus: 'Mastering the fundamental mathematical or systems building blocks.',
      suggestedBooks: [{ bookId: book.id, title: book.title, chapters: 'Chapters 1-3' }],
      milestones: [
        {
          id: `m-1-1`,
          title: 'Foundational Definitions & Terminology',
          chapterReference: 'Chapter 1: Overview & Preliminaries',
          topics: bTopics.slice(0, 2),
          practiceGoal: 'Complete initial conceptual check questions and notation exercises.',
          status: 'In Progress' as const,
          estimatedHours: 6
        },
        {
          id: `m-1-2`,
          title: 'Core Analytical Models',
          chapterReference: 'Chapter 2: Structural Abstractions',
          topics: bTopics.slice(2, 4),
          practiceGoal: 'Solve 5 foundational problems with paper proofs/code.',
          status: 'Not Started' as const,
          estimatedHours: 8
        }
      ]
    },
    {
      weekNumber: 2,
      title: 'Core Mechanisms & Implementations',
      focus: 'Deep dive into primary algorithms, protocols, or kernel structures.',
      suggestedBooks: [{ bookId: book.id, title: book.title, chapters: 'Chapters 4-6' }],
      milestones: [
        {
          id: `m-2-1`,
          title: 'Primary Design Patterns & Execution Flow',
          chapterReference: 'Chapters 4 & 5',
          topics: bTopics.slice(4, 7),
          practiceGoal: 'Trace algorithmic execution paths and step-by-step edge cases.',
          status: 'Not Started' as const,
          estimatedHours: 9
        },
        {
          id: `m-2-2`,
          title: 'Intermediate Problem Solving',
          chapterReference: 'Chapter 6',
          topics: bTopics.slice(6, 8),
          practiceGoal: 'Implement runnable test scripts or complete 8 standard problem sets.',
          status: 'Not Started' as const,
          estimatedHours: 8
        }
      ]
    },
    {
      weekNumber: 3,
      title: 'Optimization & Exam Application',
      focus: 'Synthesizing knowledge for complex exam questions and performance tuning.',
      suggestedBooks: [{ bookId: book.id, title: book.title, chapters: 'Chapters 7-9' }],
      milestones: [
        {
          id: `m-3-1`,
          title: 'Advanced Heuristics & Boundary Cases',
          chapterReference: 'Chapters 7 & 8',
          topics: bTopics.slice(8, 10),
          practiceGoal: 'Solve 4 previous university exam questions under timed conditions.',
          status: 'Not Started' as const,
          estimatedHours: 10
        },
        {
          id: `m-3-2`,
          title: 'Performance Analysis & Trade-offs',
          chapterReference: 'Chapter 9',
          topics: bTopics.slice(10, 12),
          practiceGoal: 'Compare time/space or throughput trade-offs across different architectures.',
          status: 'Not Started' as const,
          estimatedHours: 7
        }
      ]
    },
    {
      weekNumber: 4,
      title: 'Synthesis, Real-world Systems & Final Review',
      focus: 'Connecting theory to production systems and comprehensive final review.',
      suggestedBooks: [{ bookId: book.id, title: book.title, chapters: 'Chapters 10+' }],
      milestones: [
        {
          id: `m-4-1`,
          title: 'Frontier Topics & Case Studies',
          chapterReference: 'Selected Advanced Chapters',
          topics: bSyllabus.slice(0, 3),
          practiceGoal: 'Review comprehensive chapter summary notes and test yourself on flashcards.',
          status: 'Not Started' as const,
          estimatedHours: 6
        },
        {
          id: `m-4-2`,
          title: 'Full Mock Assessment',
          chapterReference: 'Review & Appendix',
          topics: ['Comprehensive Synthesis'],
          practiceGoal: 'Complete full comprehensive syllabus mock test.',
          status: 'Not Started' as const,
          estimatedHours: 5
        }
      ]
    }
  ];

  return {
    id: `rp-${Date.now()}`,
    subject,
    purpose: purpose as any,
    level: level as any,
    syllabusTitle: `${subject} Accelerated Mastery Path`,
    totalWeeks: 4,
    weeks,
    overallProgress: 12,
    createdAt: new Date().toISOString()
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ----------------------------------------------------
  // REST API Endpoints
  // ----------------------------------------------------

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'LEXORA Backend Engine', version: '2.0.0' });
  });

  // 1. Auth & Profiles
  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, preferredLevel, preferredPurpose, preferredSubjects } = req.body;
    if (!email || !name) {
      return res.status(400).json({ error: 'Name and email are required.' });
    }
    const existing = usersDatabase.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists.' });
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=200&q=80`,
      preferredLevel: preferredLevel || 'Intermediate',
      preferredPurpose: preferredPurpose || 'Exam Preparation',
      preferredSubjects: preferredSubjects || ['Data Structures & Algorithms'],
      token: `lx-token-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    usersDatabase.push(newUser);
    userPreferencesStore[newUser.id] = {
      preferredDifficulty: newUser.preferredLevel,
      preferredLearningPurpose: newUser.preferredPurpose,
      previouslySelectedSubjects: newUser.preferredSubjects,
      likedBookIds: [],
      dislikedBookIds: [],
      completedBookIds: [],
      conceptBias: 50,
      weights: { syllabusMatch: 0.40, purposeMatch: 0.25, levelMatch: 0.20, quality: 0.15 }
    };

    res.status(201).json({ user: newUser, token: newUser.token });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email } = req.body;
    const user = usersDatabase.find(u => u.email.toLowerCase() === (email || '').toLowerCase()) || usersDatabase[0];
    res.json({
      user: { ...user, token: `lx-session-${user.id}` },
      token: `lx-session-${user.id}`
    });
  });

  app.get('/api/auth/me', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-demo-01';
    const user = usersDatabase.find(u => u.id === userId) || usersDatabase[0];
    const preferences = userPreferencesStore[user.id] || userPreferencesStore['usr-demo-01'];
    res.json({ user, preferences });
  });

  // 2. Books Catalog
  app.get('/api/books', (req, res) => {
    const { subject, level, purpose, query: searchQ, sort } = req.query;
    let results = [...booksDatabase];

    if (subject && typeof subject === 'string' && subject !== 'All') {
      const sLower = subject.toLowerCase();
      results = results.filter(b => b.subjects.some(s => s.toLowerCase().includes(sLower)));
    }

    if (level && typeof level === 'string' && level !== 'All') {
      results = results.filter(b => b.difficultyLevel.toLowerCase() === level.toLowerCase());
    }

    if (purpose && typeof purpose === 'string') {
      results = results.filter(b => b.purposeTags.includes(purpose as any));
    }

    if (searchQ && typeof searchQ === 'string' && searchQ.trim()) {
      const q = searchQ.toLowerCase();
      results = results.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.includes(q) ||
        b.topics.some(t => t.toLowerCase().includes(q)) ||
        b.description.toLowerCase().includes(q)
      );
    }

    if (sort === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'practice') {
      results.sort((a, b) => b.practiceScore - a.practiceScore);
    } else if (sort === 'concept') {
      results.sort((a, b) => b.conceptScore - a.conceptScore);
    } else if (sort === 'exam') {
      results.sort((a, b) => b.examScore - a.examScore);
    }

    res.json({ books: results, total: results.length });
  });

  app.get('/api/books/:id', (req, res) => {
    const book = booksDatabase.find(b => b.id === req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Academic book not found.' });
    }
    // Find similar books in the same subject
    const similarBooks = booksDatabase
      .filter(b => b.id !== book.id && b.subjects.some(s => book.subjects.includes(s)))
      .slice(0, 3);

    res.json({ book, similarBooks });
  });

  // 3. Syllabus Presets & Upload
  app.get('/api/syllabus/presets', (req, res) => {
    res.json({ presets: SAMPLE_SYLLABI });
  });

  app.post('/api/syllabus/upload', upload.single('syllabusFile'), async (req, res) => {
    try {
      let extractedText = '';
      let fileName = 'Uploaded-Syllabus.txt';
      let fileSize = 0;

      if (req.file) {
        fileName = req.file.originalname;
        fileSize = req.file.size;
        // Simple plain text / buffer decode
        extractedText = req.file.buffer.toString('utf-8');

        // Check if PDF binary header
        if (fileName.toLowerCase().endsWith('.pdf') || req.file.mimetype === 'application/pdf') {
          // If binary PDF characters, sanitize or extract readable strings
          const cleanMatches = extractedText.match(/[a-zA-Z0-9\s,\.\(\)\-:]{4,}/g);
          if (cleanMatches && cleanMatches.length > 10) {
            extractedText = cleanMatches.join(' ');
          }
        }
      } else if (req.body.syllabusText) {
        extractedText = req.body.syllabusText;
        fileName = req.body.syllabusFileName || 'Direct-Text-Input.txt';
        fileSize = extractedText.length;
      } else if (req.body.presetId) {
        const preset = SAMPLE_SYLLABI.find(p => p.id === req.body.presetId);
        if (preset) {
          extractedText = preset.sampleText;
          fileName = `${preset.courseCode}-Syllabus.pdf`;
          fileSize = extractedText.length * 2;
        }
      }

      if (!extractedText || extractedText.trim().length === 0) {
        return res.status(400).json({
          error: "We couldn't extract text from this file. Please provide a text-based PDF or choose a university preset."
        });
      }

      const extractedTopics = extractSyllabusTopics(extractedText);

      res.json({
        success: true,
        fileName,
        fileSize,
        extractedTopics,
        topicsCount: extractedTopics.length,
        previewText: extractedText.slice(0, 400) + '...',
        fullText: extractedText
      });
    } catch (err: any) {
      console.error('Syllabus parsing error:', err);
      res.status(500).json({ error: 'Failed to process syllabus file: ' + err.message });
    }
  });

  // 4. Recommendation Engine API (POST /api/recommendations)
  app.post('/api/recommendations', async (req, res) => {
    const startTime = Date.now();
    const query: RecommendationRequest = req.body;

    if (!query.subject) {
      return res.status(400).json({ error: 'Subject is required for recommendations.' });
    }

    const userId = query.userId || 'usr-demo-01';
    const userPref = userPreferencesStore[userId];

    // Extract syllabus topics
    let extractedTopics: string[] = [];
    if (query.syllabusText) {
      extractedTopics = extractSyllabusTopics(query.syllabusText);
    } else if (query.syllabusId) {
      const preset = SAMPLE_SYLLABI.find(p => p.id === query.syllabusId);
      if (preset) extractedTopics = preset.topics;
    }

    // Score and rank all books
    const scoredBooks: BookRecommendation[] = booksDatabase.map(book => {
      const { scores, matchedTopics, unmatchedTopics, explanation, bestFor } =
        calculateRecommendationScores(book, query, extractedTopics, userPref);

      return {
        rank: 0,
        book,
        matchScores: scores,
        explanation,
        matchedSyllabusTopics: matchedTopics,
        unmatchedSyllabusTopics: unmatchedTopics,
        bestFor,
        personalizedNote: userPref?.likedBookIds.includes(book.id)
          ? 'Recommended because you previously rated similar books highly.'
          : undefined
      };
    });

    // Sort descending by overallScore
    scoredBooks.sort((a, b) => b.matchScores.overallScore - a.matchScores.overallScore);

    // Assign ranks
    scoredBooks.forEach((item, index) => {
      item.rank = index + 1;
    });

    const top5 = scoredBooks.slice(0, 5);

    // Optional Gemini AI Deep Synthesis for top recommendation if key is present
    const gemini = getGeminiClient();
    if (gemini && top5.length > 0) {
      try {
        const topBook = top5[0].book;
        const prompt = `You are LEXORA, an academic AI advisor for computer science & engineering students.
Generate a concise, brilliant 2-sentence rationale for recommending "${topBook.title}" by ${topBook.author} for a student studying "${query.subject}" with goal "${query.purpose}" at "${query.level}" level. Mention syllabus alignment if relevant. Keep it encouraging and analytical.`;

        const aiResponse = await gemini.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt
        });

        if (aiResponse && aiResponse.text) {
          top5[0].explanation = aiResponse.text.trim();
        }
      } catch (e) {
        console.warn('Gemini enhancement skipped, using deterministic explanation:', e);
      }
    }

    // Save search subject to user history
    if (userPref && !userPref.previouslySelectedSubjects.includes(query.subject)) {
      userPref.previouslySelectedSubjects.push(query.subject);
    }

    const response: RecommendationResponse = {
      query,
      extractedSyllabusTopics: extractedTopics,
      recommendations: top5,
      totalAnalyzed: booksDatabase.length,
      algorithmWeights: {
        syllabusMatch: query.customWeights?.syllabusMatch ?? 0.40,
        purposeMatch: query.customWeights?.purposeMatch ?? 0.25,
        levelMatch: query.customWeights?.levelMatch ?? 0.20,
        quality: query.customWeights?.quality ?? 0.15
      },
      processingTimeMs: Date.now() - startTime
    };

    res.json(response);
  });

  // 5. Compare Books API
  app.post('/api/compare', (req, res) => {
    const { bookIds } = req.body;
    if (!Array.isArray(bookIds) || bookIds.length < 2) {
      return res.status(400).json({ error: 'Please select at least 2 books to compare.' });
    }

    const selectedBooks = booksDatabase.filter(b => bookIds.includes(b.id));

    // Determine category winners
    const bestExam = [...selectedBooks].sort((a, b) => b.examScore - a.examScore)[0];
    const bestConcepts = [...selectedBooks].sort((a, b) => b.conceptScore - a.conceptScore)[0];
    const bestPractice = [...selectedBooks].sort((a, b) => b.practiceScore - a.practiceScore)[0];
    const bestBeginner = [...selectedBooks].sort((a, b) => b.beginnerScore - a.beginnerScore)[0];

    res.json({
      books: selectedBooks,
      highlights: {
        bestExamId: bestExam?.id,
        bestConceptsId: bestConcepts?.id,
        bestPracticeId: bestPractice?.id,
        bestBeginnerId: bestBeginner?.id
      }
    });
  });

  // 6. User Library Management
  app.get('/api/library', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-demo-01';
    const items = libraryDatabase.filter(item => item.userId === userId);
    res.json({ items });
  });

  app.post('/api/library', (req, res) => {
    const { bookId, status = 'saved', notes = '', userId = 'usr-demo-01' } = req.body;
    const book = booksDatabase.find(b => b.id === bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    const existingIndex = libraryDatabase.findIndex(l => l.userId === userId && l.bookId === bookId);
    if (existingIndex >= 0) {
      libraryDatabase[existingIndex].status = status;
      libraryDatabase[existingIndex].updatedAt = new Date().toISOString();
      return res.json({ item: libraryDatabase[existingIndex], updated: true });
    }

    const newItem: LibraryItem = {
      id: `lib-${Date.now()}`,
      userId,
      bookId,
      book,
      status,
      progressPercent: 0,
      notes,
      addedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    libraryDatabase.push(newItem);
    res.status(201).json({ item: newItem, added: true });
  });

  app.put('/api/library/:id', (req, res) => {
    const { status, progressPercent, currentChapter, notes, userRating } = req.body;
    const item = libraryDatabase.find(l => l.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Library item not found' });

    if (status !== undefined) item.status = status;
    if (progressPercent !== undefined) item.progressPercent = progressPercent;
    if (currentChapter !== undefined) item.currentChapter = currentChapter;
    if (notes !== undefined) item.notes = notes;
    if (userRating !== undefined) item.userRating = userRating;
    item.updatedAt = new Date().toISOString();

    res.json({ item });
  });

  app.delete('/api/library/:id', (req, res) => {
    const initialLen = libraryDatabase.length;
    libraryDatabase = libraryDatabase.filter(l => l.id !== req.params.id);
    res.json({ success: libraryDatabase.length < initialLen });
  });

  // 7. Personalized Reading Path
  app.get('/api/reading-path', (req, res) => {
    const subject = (req.query.subject as string) || 'Data Structures & Algorithms';
    const purpose = (req.query.purpose as string) || 'Exam Preparation';
    const level = (req.query.level as string) || 'Intermediate';

    const book = booksDatabase.find(b => b.subjects.includes(subject)) || booksDatabase[0];
    const pathKey = `${subject}-${purpose}-${level}`;

    if (!readingPathsStore[pathKey]) {
      readingPathsStore[pathKey] = buildReadingPath(book, subject, purpose, level);
    }

    res.json({ path: readingPathsStore[pathKey] });
  });

  app.post('/api/reading-progress', (req, res) => {
    const { pathId, weekIndex, milestoneId, newStatus } = req.body;
    // Update matching milestone in all stored paths
    for (const key of Object.keys(readingPathsStore)) {
      const rp = readingPathsStore[key];
      for (const wk of rp.weeks) {
        const ms = wk.milestones.find(m => m.id === milestoneId);
        if (ms) {
          ms.status = newStatus;
          // Recalculate progress
          const allMs = rp.weeks.flatMap(w => w.milestones);
          const completed = allMs.filter(m => m.status === 'Completed').length;
          rp.overallProgress = Math.round((completed / allMs.length) * 100);
          return res.json({ success: true, updatedMilestone: ms, overallProgress: rp.overallProgress });
        }
      }
    }
    res.json({ success: true });
  });

  // 8. User Feedback
  app.post('/api/feedback', (req, res) => {
    const { bookId, recommendationQuery, isUseful, rating, feedbackText, selectedTags, userId = 'usr-demo-01' } = req.body;

    const newFeedback: FeedbackItem = {
      id: `fb-${Date.now()}`,
      userId,
      bookId,
      recommendationQuery,
      isUseful: isUseful ?? true,
      rating: rating ?? 5,
      feedbackText,
      selectedTags: selectedTags || [],
      createdAt: new Date().toISOString()
    };
    feedbackDatabase.push(newFeedback);

    // Update user preferences
    const userPref = userPreferencesStore[userId];
    if (userPref && bookId) {
      if (isUseful) {
        if (!userPref.likedBookIds.includes(bookId)) userPref.likedBookIds.push(bookId);
      } else {
        if (!userPref.dislikedBookIds.includes(bookId)) userPref.dislikedBookIds.push(bookId);
      }
    }

    res.status(201).json({ success: true, feedback: newFeedback });
  });

  app.get('/api/feedback', (req, res) => {
    res.json({ feedback: feedbackDatabase });
  });

  // 9. User Preferences & Weights
  app.get('/api/user-preferences', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-demo-01';
    res.json({ preferences: userPreferencesStore[userId] || userPreferencesStore['usr-demo-01'] });
  });

  app.put('/api/user-preferences', (req, res) => {
    const userId = (req.body.userId as string) || 'usr-demo-01';
    if (!userPreferencesStore[userId]) {
      userPreferencesStore[userId] = {
        preferredDifficulty: 'Intermediate',
        preferredLearningPurpose: 'Exam Preparation',
        previouslySelectedSubjects: [],
        likedBookIds: [],
        dislikedBookIds: [],
        completedBookIds: [],
        conceptBias: 50,
        weights: { syllabusMatch: 0.40, purposeMatch: 0.25, levelMatch: 0.20, quality: 0.15 }
      };
    }
    userPreferencesStore[userId] = { ...userPreferencesStore[userId], ...req.body };
    res.json({ preferences: userPreferencesStore[userId] });
  });

  // 10. Demo Reset / Seed
  app.post('/api/demo-seed', (req, res) => {
    booksDatabase = [...SEED_BOOKS];
    res.json({ success: true, message: 'Seeded fresh catalog & demo data successfully.' });
  });

  // ----------------------------------------------------
  // 11. Guided Study Search API (POST /api/study/search)
  // ----------------------------------------------------
  app.post('/api/study/search', async (req, res) => {
    try {
      const query: StudyQuery = {
        subjectOrTopic: (req.body.subjectOrTopic || '').trim(),
        institutionType: req.body.institutionType || 'university',
        institutionName: (req.body.institutionName || '').trim(),
        classOrYearOrSemester: (req.body.classOrYearOrSemester || 'Not applicable').trim(),
        helpGoal: req.body.helpGoal || 'learn'
      };

      if (!query.subjectOrTopic) {
        return res.status(400).json({ error: 'Please enter what you want to study.' });
      }

      // Step 1: Check curated verified database for match
      const curatedMatch = CURATED_ENTRIES.find(entry => entry.matcher(query));

      let bestSources: LearningSource[] = [];
      let relevantVideos: EducationalVideo[] = [];
      let quickInfo: QuickInformation | null = null;

      if (curatedMatch) {
        bestSources = [...curatedMatch.bestSources];
        relevantVideos = [...curatedMatch.videos];
        quickInfo = { ...curatedMatch.quickInfo };
      } else {
        // Build verified sources based on board / institution / domain
        const searchTerms = `${query.subjectOrTopic} ${query.institutionName} ${query.classOrYearOrSemester}`.toLowerCase();

        // 1. Board / University Specific Verified Portals
        if (query.institutionType === 'cbse' || searchTerms.includes('cbse') || searchTerms.includes('ncert')) {
          bestSources.push({
            id: 'src-gen-cbse-1',
            sourceType: 'official',
            websiteName: VERIFIED_PORTALS.ncertTextbooks.websiteName,
            pageTitle: `NCERT Official Digital Textbooks - ${query.subjectOrTopic}`,
            explanation: `National Council of Educational Research & Training official textbooks for CBSE curriculum.`,
            url: VERIFIED_PORTALS.ncertTextbooks.url,
            badgeText: 'Official Board Source',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-cbse-2',
            sourceType: 'official',
            websiteName: VERIFIED_PORTALS.cbseAcademic.websiteName,
            pageTitle: `CBSE Academic Curriculum & Sample Papers (${query.classOrYearOrSemester})`,
            explanation: `Official Central Board curriculum specifications, marks distribution, and sample blueprints.`,
            url: VERIFIED_PORTALS.cbseAcademic.url,
            badgeText: 'Official Board Portal',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-cbse-3',
            sourceType: 'platform',
            websiteName: VERIFIED_PORTALS.diksha.websiteName,
            pageTitle: `DIKSHA National Digital Education Portal - ${query.subjectOrTopic}`,
            explanation: `Ministry of Education official interactive e-learning repository.`,
            url: VERIFIED_PORTALS.diksha.url,
            badgeText: 'National Platform',
            isVerifiedReal: true
          });
        } else if (query.institutionType === 'up_board' || searchTerms.includes('up board') || searchTerms.includes('upmsp')) {
          bestSources.push({
            id: 'src-gen-up-1',
            sourceType: 'official',
            websiteName: VERIFIED_PORTALS.upmspModelPapers.websiteName,
            pageTitle: `UPMSP Official Model Papers & Syllabus (${query.classOrYearOrSemester})`,
            explanation: `Official UP Board examination papers and syllabus guidelines for High School & Intermediate.`,
            url: VERIFIED_PORTALS.upmspModelPapers.url,
            badgeText: 'Official State Board Portal',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-up-2',
            sourceType: 'official',
            websiteName: VERIFIED_PORTALS.upmspOfficial.websiteName,
            pageTitle: `UPMSP Official Board Portal - ${query.subjectOrTopic}`,
            explanation: `Uttar Pradesh Madhyamik Shiksha Parishad academic announcements and syllabus.`,
            url: VERIFIED_PORTALS.upmspOfficial.url,
            badgeText: 'Official Board Source',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-up-3',
            sourceType: 'platform',
            websiteName: VERIFIED_PORTALS.diksha.websiteName,
            pageTitle: `DIKSHA - UP Board Digital Content for ${query.subjectOrTopic}`,
            explanation: `State board curriculum aligned digital lessons and textbook PDFs.`,
            url: VERIFIED_PORTALS.diksha.url,
            badgeText: 'Govt. Education Platform',
            isVerifiedReal: true
          });
        } else if (searchTerms.includes('aktu')) {
          bestSources.push({
            id: 'src-gen-aktu-1',
            sourceType: 'official',
            websiteName: VERIFIED_PORTALS.aktuOfficial.websiteName,
            pageTitle: `AKTU Syllabus & Examination Schemes (${query.classOrYearOrSemester})`,
            explanation: `Official Dr. A.P.J. Abdul Kalam Technical University curriculum and syllabus modules.`,
            url: VERIFIED_PORTALS.aktuOfficial.url,
            badgeText: 'Official University Syllabus',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-aktu-2',
            sourceType: 'institution',
            websiteName: VERIFIED_PORTALS.nptel.websiteName,
            pageTitle: `NPTEL (IIT/IISc) Video Lectures for ${query.subjectOrTopic}`,
            explanation: `Premier technical education lectures aligned with Indian university engineering curricula.`,
            url: VERIFIED_PORTALS.nptel.url,
            badgeText: 'IIT National Programme',
            isVerifiedReal: true
          });
        } else if (searchTerms.includes('delhi university') || searchTerms.includes('du')) {
          bestSources.push({
            id: 'src-gen-du-1',
            sourceType: 'official',
            websiteName: VERIFIED_PORTALS.delhiUniversity.websiteName,
            pageTitle: `University of Delhi UG/PG Course Curriculum`,
            explanation: `Official DU department syllabi and academic course modules.`,
            url: VERIFIED_PORTALS.delhiUniversity.url,
            badgeText: 'Official University Source',
            isVerifiedReal: true
          });
        }

        // 2. Domain-Specific Authoritative Sources
        if (searchTerms.includes('python') || searchTerms.includes('programming') || searchTerms.includes('coding')) {
          bestSources.push({
            id: 'src-gen-py-1',
            sourceType: 'official',
            websiteName: VERIFIED_PORTALS.pythonDocs.websiteName,
            pageTitle: `Python 3 Official Tutorial & Documentation`,
            explanation: `Official language documentation and standard library reference.`,
            url: VERIFIED_PORTALS.pythonDocs.url,
            badgeText: 'Official Language Docs',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-w3-1',
            sourceType: 'platform',
            websiteName: VERIFIED_PORTALS.w3schools.websiteName,
            pageTitle: `W3Schools Interactive Programming Tutorial - ${query.subjectOrTopic}`,
            explanation: `Interactive beginner-friendly tutorials with runnable code snippets.`,
            url: VERIFIED_PORTALS.w3schools.url,
            badgeText: 'Interactive Platform',
            isVerifiedReal: true
          });
        }

        if (searchTerms.includes('physics') || searchTerms.includes('thermodynamics') || searchTerms.includes('mechanics')) {
          bestSources.push({
            id: 'src-gen-phys-1',
            sourceType: 'reference',
            websiteName: VERIFIED_PORTALS.hyperPhysics.websiteName,
            pageTitle: `HyperPhysics Conceptual Exploration - ${query.subjectOrTopic}`,
            explanation: `Georgia State University interactive physics concept maps and formulas.`,
            url: VERIFIED_PORTALS.hyperPhysics.url,
            badgeText: 'University Reference',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-openstax-1',
            sourceType: 'institution',
            websiteName: VERIFIED_PORTALS.openStax.websiteName,
            pageTitle: `OpenStax (Rice University) Peer-Reviewed STEM Textbooks`,
            explanation: `Free peer-reviewed college and university level open textbooks.`,
            url: VERIFIED_PORTALS.openStax.url,
            badgeText: 'Open Peer-Reviewed Textbook',
            isVerifiedReal: true
          });
        }

        if (searchTerms.includes('data structure') || searchTerms.includes('algorithm') || searchTerms.includes('dbms') || searchTerms.includes('os') || searchTerms.includes('computer')) {
          bestSources.push({
            id: 'src-gen-gfg-1',
            sourceType: 'platform',
            websiteName: VERIFIED_PORTALS.geeksforgeeks.websiteName,
            pageTitle: `GeeksforGeeks Academic CS - ${query.subjectOrTopic}`,
            explanation: `In-depth computer science tutorials, algorithms, and semester exam notes.`,
            url: VERIFIED_PORTALS.geeksforgeeks.url,
            badgeText: 'Accredited CS Platform',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-mit-1',
            sourceType: 'institution',
            websiteName: VERIFIED_PORTALS.mitOcw.websiteName,
            pageTitle: `MIT OpenCourseWare - Computer Science & Engineering`,
            explanation: `Free course notes, problem sets, and syllabi from MIT faculty.`,
            url: VERIFIED_PORTALS.mitOcw.url,
            badgeText: 'MIT University Portal',
            isVerifiedReal: true
          });
        }

        // Ensure at least recognized learning platforms if nothing matched
        if (bestSources.length === 0) {
          bestSources.push({
            id: 'src-gen-khan-1',
            sourceType: 'platform',
            websiteName: VERIFIED_PORTALS.khanAcademy.websiteName,
            pageTitle: `Khan Academy Free Mastery Learning - ${query.subjectOrTopic}`,
            explanation: `Expert-created video lessons and practice exercises across math, science, and computing.`,
            url: VERIFIED_PORTALS.khanAcademy.url,
            badgeText: 'Recognized Platform',
            isVerifiedReal: true
          });
          bestSources.push({
            id: 'src-gen-nptel-fallback',
            sourceType: 'institution',
            websiteName: VERIFIED_PORTALS.nptel.websiteName,
            pageTitle: `NPTEL / SWAYAM National Digital Repository - ${query.subjectOrTopic}`,
            explanation: `Higher education courses and video modules from premier Indian institutions.`,
            url: VERIFIED_PORTALS.nptel.url,
            badgeText: 'National Repository',
            isVerifiedReal: true
          });
        }

        // Relevant Videos - generate real YouTube search URLs
        const encodedQuery = encodeURIComponent(`${query.subjectOrTopic} ${query.institutionName} ${query.classOrYearOrSemester}`.trim());
        relevantVideos = [
          {
            id: `vid-srch-1`,
            title: `Best Educational Lectures for ${query.subjectOrTopic}`,
            channelName: 'Curated Educational Channels (NPTEL, Khan Academy, Gate Smashers)',
            thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=480&q=80',
            description: `Click to watch top-rated educational videos covering ${query.subjectOrTopic} tailored to your academic level.`,
            videoUrl: `https://www.youtube.com/results?search_query=${encodedQuery}`,
            isDirectVideo: false
          },
          {
            id: `vid-srch-2`,
            title: `${query.subjectOrTopic} One Shot Complete Revision & Key Concepts`,
            channelName: 'Top Academic Educators',
            thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=480&q=80',
            description: `Quick concept revision and step-by-step problem walkthroughs for ${query.subjectOrTopic}.`,
            videoUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${query.subjectOrTopic} one shot revision`)}`,
            isDirectVideo: false
          },
          {
            id: `vid-srch-3`,
            title: `${query.subjectOrTopic} Previous Year Questions & Solved Problems`,
            channelName: 'Exam Preparation Mentors',
            thumbnailUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=480&q=80',
            description: `Past exam question papers, numerical solutions, and high-yield scoring topics.`,
            videoUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${query.subjectOrTopic} ${query.institutionName} previous year questions`)}`,
            isDirectVideo: false
          }
        ];
      }

      // Step 2: Generate AI Quick Information if not from curated entry or if Gemini available
      const gemini = getGeminiClient();
      if (gemini && !curatedMatch) {
        try {
          const aiPrompt = `You are LEXORA, an academic AI advisor.
Generate a concise, high-quality learning overview for a student:
- Topic/Subject: "${query.subjectOrTopic}"
- Education Level: "${query.classOrYearOrSemester}"
- Board/University: "${query.institutionName || query.institutionType}"
- Help Goal: "${query.helpGoal}"

Return a valid JSON object strictly matching this schema:
{
  "topicTitle": string,
  "overview": string (2-3 sentences explaining what this topic is),
  "importantConcepts": string[] (4-6 key concepts or subtopics),
  "keyPoints": string[] (3-4 essential takeaways or formulas),
  "basicExplanation": string (an intuitive analogy or conceptual explanation),
  "examRelevance": string (importance in exams, typical marks, or question patterns)
}`;

          const aiResp = await gemini.models.generateContent({
            model: 'gemini-3.8-flash',
            contents: aiPrompt,
            config: {
              responseMimeType: 'application/json'
            }
          });

          if (aiResp && aiResp.text) {
            const parsed = JSON.parse(aiResp.text.trim());
            quickInfo = {
              topicTitle: parsed.topicTitle || query.subjectOrTopic,
              overview: parsed.overview || `Essential study guide for ${query.subjectOrTopic}.`,
              importantConcepts: Array.isArray(parsed.importantConcepts) ? parsed.importantConcepts : [],
              keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints : [],
              basicExplanation: parsed.basicExplanation || '',
              examRelevance: parsed.examRelevance || 'Relevant for course assessments and examinations.',
              sourceLabel: 'AI-generated explanation'
            };
          }
        } catch (err) {
          console.warn('Gemini QuickInfo generation fallback:', err);
        }
      }

      // Fallback deterministic Quick Information if Gemini unavailable
      if (!quickInfo) {
        quickInfo = {
          topicTitle: query.subjectOrTopic,
          overview: `${query.subjectOrTopic} is a core academic subject in the ${query.institutionName || query.institutionType} curriculum. Mastery requires understanding core definitions, foundational theories, and systematic problem solving.`,
          importantConcepts: [
            `Core definitions and foundational laws of ${query.subjectOrTopic}`,
            `Standard mathematical or algorithmic formulation`,
            `Analytical problem solving and derivations`,
            `Practical applications and modern relevance`
          ],
          keyPoints: [
            `Ensure thorough familiarity with official textbook chapters and syllabus scope.`,
            `Practice standard numerical exercises and previous year exam questions.`,
            `Review fundamental formulas and summarize definitions in a concise revision sheet.`
          ],
          basicExplanation: `When learning ${query.subjectOrTopic}, build intuition first before memorizing formulas. Break down complex theorems into smaller verifiable steps, and relate each concept to practical real-world scenarios.`,
          examRelevance: `Consistently featured in midterm and final examinations for ${query.classOrYearOrSemester}. Expect both theoretical explanations and application-based numerical or coding questions.`,
          sourceLabel: 'AI-generated explanation'
        };
      }

      // Step 3: Match recommended textbooks from catalog
      const qLower = query.subjectOrTopic.toLowerCase();
      const matchedBooks = booksDatabase.filter(book => {
        const titleMatch = book.title.toLowerCase().includes(qLower);
        const subjectMatch = book.subjects.some(s => s.toLowerCase().includes(qLower) || qLower.includes(s.toLowerCase()));
        const topicMatch = book.topics.some(t => t.toLowerCase().includes(qLower) || qLower.includes(t.toLowerCase()));
        return titleMatch || subjectMatch || topicMatch;
      });

      const fallbackSearchUrls = generateVerifiedFallbackSearch(query);

      const responsePayload: StudyResultsResponse = {
        query,
        bestSources,
        relevantVideos,
        quickInfo,
        books: matchedBooks.slice(0, 4),
        fallbackSearchUrls
      };

      res.json(responsePayload);
    } catch (err: any) {
      console.error('Error in /api/study/search:', err);
      res.status(500).json({ error: 'Failed to process study search: ' + err.message });
    }
  });

  // ----------------------------------------------------
  // 12. Contextual Ask-AI Endpoint (POST /api/study/ask-ai)
  // ----------------------------------------------------
  app.post('/api/study/ask-ai', async (req, res) => {
    try {
      const { question, context, history = [] } = req.body;
      if (!question || !question.trim()) {
        return res.status(400).json({ error: 'Question is required.' });
      }

      const gemini = getGeminiClient();
      if (!gemini) {
        return res.json({
          answer: `Here is guidance on "${question}" for ${context?.subjectOrTopic || 'your topic'}: Focus on the core definitions, standard proof or algorithm steps, and practice previous year examination questions from ${context?.institutionName || 'your board'}.`,
          suggestedFollowUps: [
            `What are the most common exam questions on this topic?`,
            `Can you explain this with a real-world analogy?`,
            `What formulas or code templates should I remember?`
          ]
        });
      }

      const systemContext = `You are LEXORA, an elite academic AI tutor.
Student Context:
- Topic / Subject: ${context?.subjectOrTopic || 'General'}
- Board / University: ${context?.institutionName || context?.institutionType || 'General'}
- Class / Semester / Year: ${context?.classOrYearOrSemester || 'General'}
- Learning Help Goal: ${context?.helpGoal || 'Learn'}

The student asks:
"${question}"

Instructions:
1. Provide a clear, step-by-step, engaging explanation appropriate for their exact level.
2. If mathematics or formulas are involved, write them cleanly.
3. If coding is involved, provide clean, commented code.
4. Conclude with 2-3 short, highly relevant follow-up questions the student can ask next.

Output your response in valid JSON format:
{
  "answer": string (markdown supported),
  "suggestedFollowUps": string[] (2-3 items)
}`;

      const aiResp = await gemini.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: systemContext,
        config: {
          responseMimeType: 'application/json'
        }
      });

      if (aiResp && aiResp.text) {
        try {
          const parsed = JSON.parse(aiResp.text.trim());
          return res.json({
            answer: parsed.answer || aiResp.text,
            suggestedFollowUps: parsed.suggestedFollowUps || []
          });
        } catch {
          return res.json({
            answer: aiResp.text,
            suggestedFollowUps: [
              `Can you give a practical example?`,
              `How is this tested in exams?`
            ]
          });
        }
      }

      res.json({
        answer: `I've analyzed your question regarding ${context?.subjectOrTopic}. Make sure to review the fundamental definitions and textbook exercises.`,
        suggestedFollowUps: [`What are key exam questions?`, `Explain step-by-step.`]
      });
    } catch (err: any) {
      console.error('Ask AI error:', err);
      res.status(500).json({ error: 'Failed to generate AI answer: ' + err.message });
    }
  });

  // ----------------------------------------------------
  // Static Assets (Favicon, Logos, Brand Assets)
  // ----------------------------------------------------
  const publicPath = path.join(process.cwd(), 'public');
  app.use(express.static(publicPath));

  // Explicit handlers for the exact uploaded LEXORA logo file
  const logoFilename = 'ChatGPT Image Sep 13, 2026, 08_31_39 PM.png';
  const serveLogo = (req: express.Request, res: express.Response) => {
    const candidates = [
      path.join(publicPath, logoFilename),
      path.join(process.cwd(), logoFilename),
      path.join(publicPath, 'logo.png'),
      path.join(publicPath, 'lexora-logo.png'),
      path.join(publicPath, 'logo-mark.png')
    ];
    for (const candidate of candidates) {
      if (fs.existsSync(candidate)) {
        res.setHeader('Content-Type', 'image/png');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.sendFile(candidate);
      }
    }
    // If not found yet, return 404
    res.status(404).send('Logo file not found');
  };

  app.get('/' + encodeURI(logoFilename), serveLogo);
  app.get('/' + logoFilename, serveLogo);
  app.get('/lexora-logo.png', serveLogo);

  // Explicit favicon handler for browser requests
  app.get('/favicon.ico', (req, res) => {
    res.sendFile(path.join(publicPath, 'favicon.ico'));
  });

  // ----------------------------------------------------
  // Vite Integration (Dev vs Prod)
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LEXORA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start LEXORA server:', err);
});

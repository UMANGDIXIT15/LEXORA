import {
  Book,
  RecommendationRequest,
  RecommendationResponse,
  SyllabusPreset,
  LibraryItem,
  FeedbackItem,
  UserPreferences,
  User,
  ReadingPath,
  StudyQuery,
  StudyResultsResponse,
  AskAiRequest,
  AskAiResponse
} from '../types';

export const api = {
  // Books
  async getBooks(params?: { subject?: string; level?: string; purpose?: string; query?: string; sort?: string }): Promise<{ books: Book[]; total: number }> {
    const searchParams = new URLSearchParams();
    if (params?.subject) searchParams.append('subject', params.subject);
    if (params?.level) searchParams.append('level', params.level);
    if (params?.purpose) searchParams.append('purpose', params.purpose);
    if (params?.query) searchParams.append('query', params.query);
    if (params?.sort) searchParams.append('sort', params.sort);

    const res = await fetch(`/api/books?${searchParams.toString()}`);
    if (!res.ok) throw new Error('Failed to load books');
    return res.json();
  },

  async getBookById(id: string): Promise<{ book: Book; similarBooks: Book[] }> {
    const res = await fetch(`/api/books/${id}`);
    if (!res.ok) throw new Error('Failed to load book details');
    return res.json();
  },

  // Recommendations
  async getRecommendations(req: RecommendationRequest): Promise<RecommendationResponse> {
    const res = await fetch('/api/recommendations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Recommendation failed' }));
      throw new Error(err.error || 'Failed to generate recommendations');
    }
    return res.json();
  },

  // Syllabus
  async getSyllabusPresets(): Promise<{ presets: SyllabusPreset[] }> {
    const res = await fetch('/api/syllabus/presets');
    if (!res.ok) throw new Error('Failed to load syllabus presets');
    return res.json();
  },

  async uploadSyllabus(fileOrText: { file?: File; text?: string; fileName?: string; presetId?: string }): Promise<{
    success: boolean;
    fileName: string;
    fileSize: number;
    extractedTopics: string[];
    topicsCount: number;
    previewText: string;
    fullText: string;
  }> {
    if (fileOrText.file) {
      const formData = new FormData();
      formData.append('syllabusFile', fileOrText.file);
      const res = await fetch('/api/syllabus/upload', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Upload failed' }));
        throw new Error(err.error || 'Failed to upload syllabus');
      }
      return res.json();
    } else {
      const res = await fetch('/api/syllabus/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          syllabusText: fileOrText.text,
          syllabusFileName: fileOrText.fileName,
          presetId: fileOrText.presetId
        })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Processing failed' }));
        throw new Error(err.error || 'Failed to parse syllabus');
      }
      return res.json();
    }
  },

  // Compare
  async compareBooks(bookIds: string[]): Promise<{
    books: Book[];
    highlights: {
      bestExamId?: string;
      bestConceptsId?: string;
      bestPracticeId?: string;
      bestBeginnerId?: string;
    };
  }> {
    const res = await fetch('/api/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookIds })
    });
    if (!res.ok) throw new Error('Failed to compare books');
    return res.json();
  },

  // Library
  async getLibrary(userId?: string): Promise<{ items: LibraryItem[] }> {
    const res = await fetch(`/api/library?userId=${userId || 'usr-demo-01'}`);
    if (!res.ok) throw new Error('Failed to fetch library');
    return res.json();
  },

  async addToLibrary(bookId: string, status = 'saved', notes = '', userId = 'usr-demo-01'): Promise<{ item: LibraryItem }> {
    const res = await fetch('/api/library', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId, status, notes, userId })
    });
    if (!res.ok) throw new Error('Failed to add book to library');
    return res.json();
  },

  async updateLibraryItem(id: string, updates: Partial<LibraryItem>): Promise<{ item: LibraryItem }> {
    const res = await fetch(`/api/library/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!res.ok) throw new Error('Failed to update library item');
    return res.json();
  },

  async removeLibraryItem(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`/api/library/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to remove item');
    return res.json();
  },

  // Reading Path
  async getReadingPath(subject: string, purpose: string, level: string): Promise<{ path: ReadingPath }> {
    const res = await fetch(`/api/reading-path?subject=${encodeURIComponent(subject)}&purpose=${encodeURIComponent(purpose)}&level=${encodeURIComponent(level)}`);
    if (!res.ok) throw new Error('Failed to fetch reading path');
    return res.json();
  },

  async updateReadingProgress(milestoneId: string, newStatus: string): Promise<{ success: boolean; overallProgress: number }> {
    const res = await fetch('/api/reading-progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ milestoneId, newStatus })
    });
    if (!res.ok) throw new Error('Failed to update progress');
    return res.json();
  },

  // Feedback
  async submitFeedback(feedback: Partial<FeedbackItem>): Promise<{ success: boolean; feedback: FeedbackItem }> {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedback)
    });
    if (!res.ok) throw new Error('Failed to submit feedback');
    return res.json();
  },

  // User Preferences
  async getUserPreferences(userId = 'usr-demo-01'): Promise<{ preferences: UserPreferences }> {
    const res = await fetch(`/api/user-preferences?userId=${userId}`);
    if (!res.ok) throw new Error('Failed to fetch user preferences');
    return res.json();
  },

  async updateUserPreferences(userId = 'usr-demo-01', updates: Partial<UserPreferences>): Promise<{ preferences: UserPreferences }> {
    const res = await fetch('/api/user-preferences', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ...updates })
    });
    if (!res.ok) throw new Error('Failed to update user preferences');
    return res.json();
  },

  // Auth
  async login(email: string, password?: string): Promise<{ user: User; token: string }> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },

  async register(data: { name: string; email: string; preferredLevel?: string; preferredPurpose?: string; preferredSubjects?: string[] }): Promise<{ user: User; token: string }> {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Registration failed' }));
      throw new Error(err.error || 'Registration failed');
    }
    return res.json();
  },

  // ----------------------------------------------------
  // Guided Study Search & Ask AI
  // ----------------------------------------------------
  async searchStudyResources(query: StudyQuery): Promise<StudyResultsResponse> {
    const res = await fetch('/api/study/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Search failed' }));
      throw new Error(err.error || 'Search failed');
    }
    return res.json();
  },

  async askAiAboutTopic(reqData: AskAiRequest): Promise<AskAiResponse> {
    const res = await fetch('/api/study/ask-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reqData)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'AI request failed' }));
      throw new Error(err.error || 'AI request failed');
    }
    return res.json();
  }
};

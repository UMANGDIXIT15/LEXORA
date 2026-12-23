import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { LibraryProvider } from './context/LibraryContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { CompareFloatingBar } from './components/CompareFloatingBar';
import { HomePage } from './pages/HomePage';
import { FindBooksPage } from './pages/FindBooksPage';
import { ResultsPage } from './pages/ResultsPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { ComparePage } from './pages/ComparePage';
import { ReadingPathPage } from './pages/ReadingPathPage';
import { LibraryPage } from './pages/LibraryPage';
import { ProfilePage } from './pages/ProfilePage';
import { AboutPage } from './pages/AboutPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SplashScreen } from './components/SplashScreen';
import { Book, RecommendationRequest, RecommendationResponse, StudyResultsResponse } from './types';

function MainApp() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [initialWizardQuery, setInitialWizardQuery] = useState<Partial<RecommendationRequest> | undefined>(undefined);
  const [recommendationResults, setRecommendationResults] = useState<RecommendationResponse | null>(null);
  const [studyResults, setStudyResults] = useState<StudyResultsResponse | null>(null);

  // Handlers
  const handleStartWizard = (query?: Partial<RecommendationRequest>) => {
    setInitialWizardQuery(query);
    setActiveTab('find-books');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecommendationsReady = (results: RecommendationResponse, sResults?: StudyResultsResponse) => {
    setRecommendationResults(results);
    if (sResults) {
      setStudyResults(sResults);
    }
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
    setActiveTab('book-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartReadingPath = (book: Book) => {
    setSelectedBook(book);
    setActiveTab('reading-path');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreSubject = (subject: string) => {
    setInitialWizardQuery({ subject });
    setActiveTab('find-books');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 flex flex-col justify-between selection:bg-purple-500 selection:text-white font-sans">
      {/* Initial App Splash / Loading Screen */}
      <SplashScreen minDurationMs={1000} />

      {/* Top Floating Glassmorphic Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {/* Main Page Content Router */}
      <main className="flex-1 w-full pt-4 pb-12">
        <ErrorBoundary
          fallbackTitle="Navigation Error"
          onReset={() => setActiveTab('home')}
          onGoBack={() => setActiveTab('home')}
        >
          {activeTab === 'home' && (
            <HomePage
              onStartWizard={handleStartWizard}
              onSelectBook={handleSelectBook}
              onExploreSubject={handleExploreSubject}
            />
          )}

          {activeTab === 'find-books' && (
            <FindBooksPage
              initialQuery={initialWizardQuery}
              onRecommendationsReady={handleRecommendationsReady}
            />
          )}

          {activeTab === 'results' && (
            <ResultsPage
              results={recommendationResults}
              studyResults={studyResults}
              onSelectBook={handleSelectBook}
              onStartReadingPath={handleStartReadingPath}
              onModifyQuery={() => setActiveTab('find-books')}
              onCompare={() => setActiveTab('compare')}
            />
          )}

          {activeTab === 'book-details' && (
            selectedBook ? (
              <BookDetailsPage
                book={selectedBook}
                onBack={() => {
                  if (recommendationResults || studyResults) {
                    setActiveTab('results');
                  } else {
                    setActiveTab('home');
                  }
                }}
                onSelectSimilarBook={handleSelectBook}
                onStartReadingPath={handleStartReadingPath}
              />
            ) : (
              <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
                <p className="text-slate-400 text-sm">No book selected</p>
                <button
                  onClick={() => setActiveTab('find-books')}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold"
                >
                  Find Books
                </button>
              </div>
            )
          )}

          {activeTab === 'compare' && (
            <ComparePage onSelectBook={handleSelectBook} />
          )}

          {activeTab === 'reading-path' && (
            <ReadingPathPage
              initialBook={selectedBook || undefined}
              onSelectBook={handleSelectBook}
            />
          )}

          {activeTab === 'library' && (
            <LibraryPage
              onSelectBook={handleSelectBook}
              onExploreClick={() => setActiveTab('find-books')}
            />
          )}

          {activeTab === 'profile' && (
            <ProfilePage />
          )}

          {activeTab === 'about' && (
            <AboutPage />
          )}
        </ErrorBoundary>
      </main>

      {/* Floating Bottom Comparison Drawer Bar */}
      {activeTab !== 'compare' && (
        <CompareFloatingBar onCompareClick={() => setActiveTab('compare')} />
      )}

      {/* Footer with Transparency statement */}
      <Footer setActiveTab={setActiveTab} />

      {/* Authentication & Profile Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LibraryProvider>
        <MainApp />
      </LibraryProvider>
    </AuthProvider>
  );
}

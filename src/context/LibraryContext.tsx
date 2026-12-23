import React, { createContext, useContext, useState, useEffect } from 'react';
import { LibraryItem, LibraryStatus } from '../types';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

interface LibraryContextType {
  items: LibraryItem[];
  isLoading: boolean;
  isBookSaved: (bookId: string) => boolean;
  getBookStatus: (bookId: string) => LibraryStatus | null;
  addToLibrary: (bookId: string, status?: LibraryStatus, notes?: string) => Promise<void>;
  updateLibraryItem: (id: string, updates: Partial<LibraryItem>) => Promise<void>;
  removeLibraryItem: (id: string) => Promise<void>;
  compareList: string[]; // List of book IDs selected for comparison (2 to 4)
  toggleCompareBook: (bookId: string) => void;
  clearCompareList: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [compareList, setCompareList] = useState<string[]>(['clrs-intro-algorithms', 'grokking-algorithms']);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchLibrary = async () => {
    try {
      const res = await api.getLibrary(user?.id || 'usr-demo-01');
      setItems(res.items);
    } catch (e) {
      console.warn('Failed to load library items', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLibrary();
  }, [user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const isBookSaved = (bookId: string) => {
    return items.some(item => item.bookId === bookId);
  };

  const getBookStatus = (bookId: string): LibraryStatus | null => {
    const item = items.find(i => i.bookId === bookId);
    return item ? item.status : null;
  };

  const addToLibrary = async (bookId: string, status: LibraryStatus = 'saved', notes = '') => {
    try {
      const res = await api.addToLibrary(bookId, status, notes, user?.id || 'usr-demo-01');
      setItems(prev => {
        const idx = prev.findIndex(i => i.bookId === bookId);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = res.item;
          return updated;
        }
        return [...prev, res.item];
      });
      showToast(`Added to your Library under ${status.toUpperCase()}!`);
    } catch (err: any) {
      showToast(err.message || 'Failed to add to library');
    }
  };

  const updateLibraryItem = async (id: string, updates: Partial<LibraryItem>) => {
    try {
      const res = await api.updateLibraryItem(id, updates);
      setItems(prev => prev.map(i => (i.id === id ? res.item : i)));
      showToast('Library item updated successfully.');
    } catch (err: any) {
      showToast('Update failed');
    }
  };

  const removeLibraryItem = async (id: string) => {
    try {
      await api.removeLibraryItem(id);
      setItems(prev => prev.filter(i => i.id !== id));
      showToast('Removed book from your library.');
    } catch (err: any) {
      showToast('Remove failed');
    }
  };

  const toggleCompareBook = (bookId: string) => {
    setCompareList(prev => {
      if (prev.includes(bookId)) {
        const filtered = prev.filter(id => id !== bookId);
        showToast('Removed from comparison list');
        return filtered;
      }
      if (prev.length >= 4) {
        showToast('You can compare a maximum of 4 books at once.');
        return prev;
      }
      const updated = [...prev, bookId];
      showToast(`Added to compare list (${updated.length}/4)`);
      return updated;
    });
  };

  const clearCompareList = () => {
    setCompareList([]);
  };

  return (
    <LibraryContext.Provider
      value={{
        items,
        isLoading,
        isBookSaved,
        getBookStatus,
        addToLibrary,
        updateLibraryItem,
        removeLibraryItem,
        compareList,
        toggleCompareBook,
        clearCompareList,
        toastMessage,
        showToast
      }}
    >
      {children}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-[#121829]/95 text-white border border-purple-500/40 shadow-2xl backdrop-blur-md flex items-center gap-3 animate-bounce" id="global-toast">
          <div className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-ping" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) throw new Error('useLibrary must be used within LibraryProvider');
  return context;
};

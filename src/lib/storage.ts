import { Repo } from '@/types/repo';

const STORAGE_KEY = 'claude-repos-dashboard';
const INITIALIZED_KEY = 'claude-repos-initialized';

// Client-side storage utilities
export const clientStorage = {
  getRepos: (): Repo[] => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error reading from localStorage:', e);
    }
    return [];
  },

  saveRepos: (repos: Repo[]): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(repos));
      // Mark as initialized once we save
      localStorage.setItem(INITIALIZED_KEY, 'true');
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
  },

  isInitialized: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(INITIALIZED_KEY) === 'true';
  },

  initFromData: (initialRepos: Repo[]): Repo[] => {
    if (typeof window === 'undefined') return initialRepos;

    // Check if we've already initialized before
    const wasInitialized = clientStorage.isInitialized();
    const stored = clientStorage.getRepos();

    // If already initialized, always use stored data (even if empty)
    if (wasInitialized) {
      return stored;
    }

    // First time: initialize with provided data
    clientStorage.saveRepos(initialRepos);
    return initialRepos;
  },

  clearAll: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(INITIALIZED_KEY);
  }
};

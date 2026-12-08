import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearches = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearches | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[] | null>(null);
  const latest = useRef<string[]>([]);
  const pendingWrite = useRef(Promise.resolve());

  useEffect(() => {
    loadRecent()
      .then((list) => {
        latest.current = list;
        setRecent(list);
      })
      .catch(() => setRecent([]));
  }, []);

  const update = useCallback((list: string[]) => {
    latest.current = list;
    setRecent(list);
    pendingWrite.current = pendingWrite.current
      .then(() => saveRecent(list))
      .catch(() => {});
  }, []);

  const add = useCallback((city: string) => update(addRecent(latest.current, city)), [update]);
  const remove = useCallback((city: string) => update(removeRecent(latest.current, city)), [update]);

  if (recent === null) return null;

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches() {
  const context = useContext(RecentSearchesContext);
  if (!context) {
    throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  }
  return context;
}

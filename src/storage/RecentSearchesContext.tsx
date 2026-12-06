import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'recent-searches';
const MAX_ITEMS = 5;

type RecentSearchesValue = {
  recent: string[];
  add: (city: string) => void;
  clear: () => void;
};

const RecentSearchesContext = createContext<RecentSearchesValue | null>(null);

function save(items: string[]) {
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {});
}

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!stored) return;
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const items = parsed.filter((item): item is string => typeof item === 'string');
          setRecent((current) => {
            const merged = [...current, ...items.filter((item) => !current.includes(item))];
            return merged.slice(0, MAX_ITEMS);
          });
        }
      })
      .catch(() => {});
  }, []);

  const add = useCallback((city: string) => {
    const name = city.trim();
    if (!name) return;
    setRecent((current) => {
      const next = [name, ...current.filter((item) => item.toLowerCase() !== name.toLowerCase())].slice(0, MAX_ITEMS);
      save(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setRecent([]);
    save([]);
  }, []);

  const value = useMemo(() => ({ recent, add, clear }), [recent, add, clear]);

  return <RecentSearchesContext.Provider value={value}>{children}</RecentSearchesContext.Provider>;
}

export function useRecentSearches(): RecentSearchesValue {
  const value = useContext(RecentSearchesContext);
  if (!value) throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  return value;
}

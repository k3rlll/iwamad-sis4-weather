import AsyncStorage from '@react-native-async-storage/async-storage';

const key = 'recent-searches';

export async function loadRecent(): Promise<string[]> {
  const stored = await AsyncStorage.getItem(key);
  const list: unknown = stored ? JSON.parse(stored) : [];
  return Array.isArray(list) ? list.filter((city): city is string => typeof city === 'string') : [];
}

export function saveRecent(list: string[]) {
  return AsyncStorage.setItem(key, JSON.stringify(list));
}

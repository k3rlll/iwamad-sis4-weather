import { expect, test } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

test('puts the latest city first without mutating the original list', () => {
  const recent = ['Oslo', 'Astana'];
  expect(addRecent(recent, 'Almaty')).toEqual(['Almaty', 'Oslo', 'Astana']);
  expect(recent).toEqual(['Oslo', 'Astana']);
});

test('uses the latest spelling and removes case-insensitive duplicates', () => {
  expect(addRecent(['Oslo', 'almaty', 'ALMATY'], 'Almaty')).toEqual(['Almaty', 'Oslo']);
});

test('keeps at most five recent searches', () => {
  expect(addRecent(['Oslo', 'Astana', 'Seoul', 'Riga', 'Paris'], 'Almaty'))
    .toEqual(['Almaty', 'Oslo', 'Astana', 'Seoul', 'Riga']);
});

test('removes a city regardless of its case', () => {
  expect(removeRecent(['Oslo', 'Almaty', 'Astana'], 'ALMATY')).toEqual(['Oslo', 'Astana']);
});

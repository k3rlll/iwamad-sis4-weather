import { expect, test } from 'vitest';
import { describeWeather } from './describeWeather';

test.each([
  [0, 'Clear'],
  [1, 'Partly cloudy'],
  [2, 'Partly cloudy'],
  [3, 'Cloudy'],
  [45, 'Fog'],
  [48, 'Fog'],
  [51, 'Drizzle'],
  [57, 'Drizzle'],
  [61, 'Rain'],
  [82, 'Rain'],
  [77, 'Snow'],
  [86, 'Snow'],
  [95, 'Thunderstorm'],
  [99, 'Thunderstorm'],
  [90, 'Unknown'],
])('describes code %i as %s', (code, condition) => {
  expect(describeWeather(code)).toBe(condition);
});

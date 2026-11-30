import { Platform, useColorScheme } from 'react-native';

const fontFamily = Platform.select({
  ios: 'system-ui',
  android: 'sans-serif',
  default: 'system-ui',
});

const fontSizes = {
  small: 13,
  body: 16,
  heading: 24,
  temperature: 56,
};

const spacing = {
  small: 8,
  medium: 16,
  large: 24,
};

export const lightTheme = {
  colors: {
    background: '#F3F7FA',
    surface: '#FFFFFF',
    text: '#142B3A',
    muted: '#536B79',
    accent: '#126C91',
    accentText: '#FFFFFF',
    border: '#CAD9E0',
    error: '#A32B2B',
  },
  fontFamily,
  fontSizes,
  spacing,
};

export const darkTheme = {
  colors: {
    background: '#0C1C27',
    surface: '#162B39',
    text: '#EFF7FA',
    muted: '#B4C9D2',
    accent: '#6AC9ED',
    accentText: '#09202C',
    border: '#365261',
    error: '#FFAAA3',
  },
  fontFamily,
  fontSizes,
  spacing,
};

export function useTheme() {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme;
}

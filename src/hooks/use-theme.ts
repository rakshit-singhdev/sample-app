/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { ThemeContext } from '@/contexts/ThemeContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useContext } from 'react';

export function useTheme() {
  const themeContext = useContext(ThemeContext);
  const scheme = useColorScheme();
  
  if (themeContext && !themeContext.useSystemTheme) {
    return Colors[themeContext.theme];
  }
  
  const theme = scheme === 'unspecified' ? 'light' : scheme;
  return Colors[theme];
}

export function useThemeToggle() {
  const themeContext = useContext(ThemeContext);
  if (!themeContext) {
    throw new Error('useThemeToggle must be used within ThemeProvider');
  }
  return themeContext;
}

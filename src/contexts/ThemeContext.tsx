import { useColorScheme as useSystemColorScheme } from '@/hooks/use-color-scheme';
import { createContext, ReactNode, useCallback, useState } from 'react';

export type ThemeType = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeType;
  toggleTheme: () => void;
  useSystemTheme: boolean;
  setUseSystemTheme: (use: boolean) => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemTheme = useSystemColorScheme();
  const [manualTheme, setManualTheme] = useState<ThemeType>('light');
  const [useSystemTheme, setUseSystemTheme] = useState(true);

  const currentTheme: ThemeType = useSystemTheme
    ? (systemTheme === 'unspecified' ? 'light' : systemTheme)
    : manualTheme;

  const toggleTheme = useCallback(() => {
    setUseSystemTheme(false);
    setManualTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, toggleTheme, useSystemTheme, setUseSystemTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

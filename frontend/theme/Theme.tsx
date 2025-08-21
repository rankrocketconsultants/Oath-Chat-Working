import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { Dark, Light, Layout, Type, type Palette } from '../design/tokens';

type Theme = { colors: Palette; layout: typeof Layout; type: typeof Type; isDark: boolean };
const ThemeContext = createContext<Theme>({ colors: Light, layout: Layout, type: Type, isDark: false });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const theme = useMemo(() => ({
    colors: isDark ? Dark : Light,
    layout: Layout,
    type: Type,
    isDark
  }), [isDark]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
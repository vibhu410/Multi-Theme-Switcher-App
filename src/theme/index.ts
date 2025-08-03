export type ThemeName = 'theme1' | 'theme2' | 'theme3';

export interface AppTheme {
  name: ThemeName;
  background: string;
  color: string;
  font: string;
  layout: string;
}

export const themes: Record<ThemeName, AppTheme> = {
  theme1: {
    name: 'theme1',
    background: '#f9f9f9',
    color: '#222',
    font: 'sans-serif',
    layout: 'minimal',
  },
  theme2: {
    name: 'theme2',
    background: '#181818',
    color: '#fff',
    font: 'serif',
    layout: 'sidebar',
  },
  theme3: {
    name: 'theme3',
    background: '#ffe4e1',
    color: '#2d2d2d',
    font: '"Pacifico", cursive',
    layout: 'card',
  }
};

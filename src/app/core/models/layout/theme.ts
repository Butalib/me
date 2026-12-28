export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const DEFAULT_THEME: Theme = 'dark';

/** The browser bar around the page follows these. */
export const THEME_COLORS: Record<Theme, string> = {
  dark: '#000000',
  light: '#ffffff',
};

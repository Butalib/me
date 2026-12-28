import { layoutArabic, notFoundArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const layoutEnglish = {
  skipLink: 'Skip to content',
  navigationLabel: 'Main',
  nextPageLabel: 'Next page',
  toTopLabel: 'Back to the top',
  brand: 'Ahmed Kamal',
  homeLabel: 'Ahmed Kamal, home',
  soundOn: 'Sound on',
  soundOff: 'Sound off',
  useLight: 'Use the light theme',
  useDark: 'Use the dark theme',
  otherLanguage: 'AR',
  otherLanguageLabel: 'AR، اقرا الصفحة دي بالعربي',
} as const;

export const notFoundEnglish = {
  heading: 'This page could not be found.',
  action: 'Go to Home',
} as const;

export const layoutCopy: Localized<Translation<typeof layoutEnglish>> = { en: layoutEnglish, ar: layoutArabic };

export const notFoundCopy: Localized<Translation<typeof notFoundEnglish>> = { en: notFoundEnglish, ar: notFoundArabic };

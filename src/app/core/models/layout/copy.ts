import { footerArabic, layoutArabic, notFoundArabic } from './copy.ar';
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

export const footerEnglish = {
  heading: 'Tell me how your work runs, and I will build the system that makes it easier.',
  action: 'Write to me on WhatsApp',
  greeting: 'Hello Ahmed, I would like to talk about a system for my work.',
  pages: 'Pages',
  pagesLabel: 'All pages',
  contact: 'Reach me',
  whatsApp: 'WhatsApp',
  cv: 'Download my CV',
  name: 'Ahmed Kamal',
} as const;

export const notFoundEnglish = {
  heading: 'This page could not be found.',
  action: 'Go to Home',
} as const;

export const layoutCopy: Localized<Translation<typeof layoutEnglish>> = { en: layoutEnglish, ar: layoutArabic };

export const footerCopy: Localized<Translation<typeof footerEnglish>> = { en: footerEnglish, ar: footerArabic };

export const notFoundCopy: Localized<Translation<typeof notFoundEnglish>> = { en: notFoundEnglish, ar: notFoundArabic };

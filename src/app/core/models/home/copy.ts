import { experienceArabic, featuredArabic, heroArabic, toolsArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const heroEnglish = {
  heading: 'I build reliable full stack products.',
  lead: "I'm Ahmed Kamal Abotalib, a full stack developer in Egypt. I build complete products, from Angular interfaces to NestJS APIs and databases.",
  projectsAction: 'See my projects',
  contactAction: 'Get in touch',
  cvAction: 'Download my CV',
} as const;

export const featuredEnglish = {
  heading: 'Products built around real workflows.',
  error: 'The projects could not be loaded. Refresh the page to try again.',
  empty: 'No projects to show yet.',
  allAction: 'All projects',
} as const;

export const toolsEnglish = {
  heading: 'What I work with',
  allAction: 'All skills, and where I used them',
} as const;

export const experienceEnglish = {
  heading: 'Building products at MD Soft.',
  duration: 'July to December 2026',
  summary:
    'Four products in one training period: the admin dashboard of قمة ظفار, an online store, a task app and a landing page. On the dashboard I built eight feature areas from the API connection to the screen, created the data layer they share, and reworked the order flow when its requirements changed.',
  pageAction: 'What I built there',
} as const;

export const heroCopy: Localized<Translation<typeof heroEnglish>> = { en: heroEnglish, ar: heroArabic };

export const featuredCopy: Localized<Translation<typeof featuredEnglish>> = { en: featuredEnglish, ar: featuredArabic };

export const toolsCopy: Localized<Translation<typeof toolsEnglish>> = { en: toolsEnglish, ar: toolsArabic };

export const experienceCopy: Localized<Translation<typeof experienceEnglish>> = { en: experienceEnglish, ar: experienceArabic };

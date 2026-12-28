import { experienceArabic, featuredArabic, heroArabic, toolsArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const heroEnglish = {
  heading: 'I build systems that save your business time.',
  lead: "I'm Ahmed Kamal Abotalib, a full stack developer in Egypt. I learn how your work runs, then build the whole system around it.",
  projectsAction: 'See my projects',
  contactAction: 'Get in touch',
  cvAction: 'Download my CV',
} as const;

export const featuredEnglish = {
  heading: 'Projects that solve a real problem.',
  error: 'The projects could not be loaded. Refresh the page to try again.',
  empty: 'No projects to show yet.',
  allAction: 'All projects',
} as const;

export const toolsEnglish = {
  heading: 'What I work with',
  allAction: 'All skills, and where I used them',
  aiAction: 'How I work with AI',
} as const;

export const experienceEnglish = {
  heading: 'What I built at MD Soft.',
  duration: 'July to December 2026',
  summary:
    'Four products in one training period: the admin dashboard of قمة ظفار, an online store, a task app and a landing page. I built eight areas of the dashboard, so the team follows orders, reservations and students from one place. When the requirements changed, I reworked the order flow to match.',
  pageAction: 'What I built there',
} as const;

export const heroCopy: Localized<Translation<typeof heroEnglish>> = { en: heroEnglish, ar: heroArabic };

export const featuredCopy: Localized<Translation<typeof featuredEnglish>> = { en: featuredEnglish, ar: featuredArabic };

export const toolsCopy: Localized<Translation<typeof toolsEnglish>> = { en: toolsEnglish, ar: toolsArabic };

export const experienceCopy: Localized<Translation<typeof experienceEnglish>> = { en: experienceEnglish, ar: experienceArabic };

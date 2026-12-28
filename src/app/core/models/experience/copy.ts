import { experiencePageArabic, roleArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const experiencePageEnglish = {
  heading: 'Products built from the data to the screen.',
  lead: 'Company work at MD Soft, freelance systems, and products of my own.',
  growthHeading: 'Ongoing engineering growth',
  growth:
    'Outside formal roles, I continue refining my fundamentals through hands-on system design practice, reading architecture and database engineering literature, and revisiting earlier engineering decisions in practical builds.',
  nextAction: 'See my skills',
} as const;

export const roleEnglish = {
  at: 'at',
  separator: ', ',
  contributions: 'Key contributions',
  responsibilities: 'Responsibilities',
  technologies: 'Technologies',
  practices: 'Practices',
  period: 'Period',
  field: 'Field',
  location: 'Location',
  projects: 'Projects I worked on',
  error: 'The experience could not be loaded. Refresh the page to try again.',
  empty: 'Professional experience will be added here as it grows.',
} as const;

export const experiencePageCopy: Localized<Translation<typeof experiencePageEnglish>> = { en: experiencePageEnglish, ar: experiencePageArabic };

export const roleCopy: Localized<Translation<typeof roleEnglish>> = { en: roleEnglish, ar: roleArabic };

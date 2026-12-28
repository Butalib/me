import { skillBoardArabic, skillsArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const skillsEnglish = {
  heading: 'The tools and technologies I use to build software.',
  lead: 'What I use to build complete applications, from Angular screens to APIs and databases.',
  practicesHeading: 'Tools and practices',
  nextAction: 'See the work',
} as const;

export const skillBoardEnglish = {
  heading: 'Skills by project',
  hint: 'Pick a project to see which of these skills it uses.',
  projectsLabel: 'Projects',
  describeProject: (name: string, count: number): string => `${name} uses ${count} of these skills.`,
  countProjects: (count: number): string => (count === 1 ? '1 project' : `${count} projects`),
  error: 'The skills could not be loaded. Refresh the page to try again.',
  empty: 'No skills to show yet.',
} as const;

export const skillsCopy: Localized<Translation<typeof skillsEnglish>> = { en: skillsEnglish, ar: skillsArabic };

export const skillBoardCopy: Localized<Translation<typeof skillBoardEnglish>> = { en: skillBoardEnglish, ar: skillBoardArabic };

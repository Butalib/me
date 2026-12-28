import { skillBoardArabic, skillsArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const skillsEnglish = {
  heading: 'The right tool for what your project needs.',
  lead: 'These are the tools I work with, and the projects where I used them. The project decides the tool.',
  traitsHeading: 'What I am like to work with',
  traits: [
    {
      icon: 'puzzle',
      title: 'Problem solver',
      description: 'I look for the cause of a problem and fix it there, so it does not come back.',
    },
    {
      icon: 'bolt',
      title: 'Fast learner',
      description: 'If your project needs a new tool, I learn it and start working with it quickly.',
    },
    {
      icon: 'clock',
      title: 'Patient',
      description: 'I listen to the end, and go over a detail as many times as it needs to be right.',
    },
    {
      icon: 'growth',
      title: 'Ambitious',
      description: 'I want every project I deliver to be better than the one before it.',
    },
  ],
  practicesHeading: 'Tools and practices',
  aiAction: 'How I work with AI',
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

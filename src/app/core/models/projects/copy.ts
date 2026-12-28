import { projectArabic, projectsArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const projectsEnglish = {
  heading: 'See what I built, and who it helps.',
  lead: 'Open a project to walk through its screens, see what each one makes easier, and read why I built it that way.',
  listHeading: 'All projects',
  error: 'The projects could not be loaded. Refresh the page to try again.',
  empty: 'No projects to show yet.',
  nextAction: 'See my skills',
} as const;

export const projectEnglish = {
  allProjects: 'All projects',
  sourceCode: 'Source code',
  live: 'Open the live site',
  private: 'Private — demo on request',
  missing: 'This project could not be found.',
  error: 'The project could not be loaded. Refresh the page to try again.',
  demoHeading: 'Walk through it',
  demoSteps: 'Screens',
  previous: 'Previous screen',
  next: 'Next screen',
  enlarge: 'Enlarge this screen',
  close: 'Close',
  viewerLabel: 'Enlarged screen',
  technologiesHeading: 'Built with',
  decisionsHeading: 'Key decisions, and what they gain',
  structureHeading: 'Structure',
  stateHeading: 'State',
  flowLabel: 'How a change travels',
} as const;

export const projectsCopy: Localized<Translation<typeof projectsEnglish>> = { en: projectsEnglish, ar: projectsArabic };

export const projectCopy: Localized<Translation<typeof projectEnglish>> = { en: projectEnglish, ar: projectArabic };

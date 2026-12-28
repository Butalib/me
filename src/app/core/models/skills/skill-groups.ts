import type { ProjectId } from '../projects/project';
import type { TechnologyName } from '../shared/technology';
import type { SkillGroup, SkillProject } from './skill';

export const SKILL_PROJECTS: readonly SkillProject[] = [
  { id: 'qimmat-dhofar', name: 'قمة ظفار' },
  { id: 'learnova', name: 'Learnova' },
  { id: 'zubair', name: 'Zubair' },
  { id: 'pharmacy-pos', name: 'Pharmacy POS' },
  { id: 'tasky', name: 'Tasky' },
  { id: 'gelokit-admin', name: 'Gelokit Admin' },
  { id: 'dr-makram', name: 'Dr. Makram clinic' },
  { id: 'nusq', name: 'Nusq' },
  { id: 'cinemaverse', name: 'Cinemaverse' },
  { id: 'hotel', name: 'Hotel' },
];

const EVERY_PROJECT: readonly ProjectId[] = SKILL_PROJECTS.map(({ id }) => id);
const ANGULAR_PROJECTS = EVERY_PROJECT.filter((id) => id !== 'hotel');

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    skills: [
      { name: 'Angular', usedIn: ANGULAR_PROJECTS },
      { name: 'TypeScript', usedIn: ANGULAR_PROJECTS },
      { name: 'React', usedIn: [] },
      { name: 'HTML5', usedIn: EVERY_PROJECT },
      { name: 'CSS3 / SCSS', usedIn: EVERY_PROJECT },
      { name: 'Angular Material / CDK', usedIn: ['qimmat-dhofar'] },
      { name: 'JavaScript', usedIn: ['hotel', 'nusq'] },
      { name: 'Tailwind CSS', usedIn: ['pharmacy-pos'] },
      { name: 'Bootstrap', usedIn: ['cinemaverse'] },
      { name: 'Chart.js', usedIn: ['cinemaverse'] },
    ],
  },
  {
    id: 'state-and-data',
    name: 'State and data',
    skills: [
      {
        name: 'Signals-based state',
        usedIn: ['qimmat-dhofar', 'learnova', 'zubair', 'pharmacy-pos', 'tasky', 'gelokit-admin', 'dr-makram', 'cinemaverse'],
      },
      { name: 'RxJS / BehaviorSubject', usedIn: ['qimmat-dhofar', 'zubair', 'pharmacy-pos', 'tasky', 'cinemaverse'] },
      { name: 'Reactive Forms', usedIn: ['qimmat-dhofar', 'learnova', 'zubair', 'tasky', 'gelokit-admin', 'cinemaverse'] },
      { name: 'REST APIs', usedIn: ['qimmat-dhofar', 'learnova', 'zubair', 'pharmacy-pos', 'tasky', 'cinemaverse'] },
      { name: 'Angular HttpClient', usedIn: ['qimmat-dhofar', 'learnova', 'zubair', 'pharmacy-pos', 'tasky', 'cinemaverse'] },
      { name: 'Auth interceptors', usedIn: ['qimmat-dhofar', 'learnova', 'zubair', 'pharmacy-pos', 'cinemaverse'] },
      { name: 'JSON Server', usedIn: ['qimmat-dhofar', 'tasky'] },
    ],
  },
  {
    id: 'platforms',
    name: 'Platforms and backend',
    skills: [
      { name: 'SSR', usedIn: ['learnova', 'zubair', 'dr-makram'] },
      { name: 'Ionic / Capacitor', usedIn: ['nusq'] },
      { name: 'Electron', usedIn: ['pharmacy-pos'] },
      { name: 'NestJS', usedIn: ['pharmacy-pos'] },
      { name: 'Express', usedIn: [] },
      { name: 'SQL', usedIn: [] },
      { name: 'MongoDB', usedIn: ['pharmacy-pos'] },
    ],
  },
];

export const WORKING_PRACTICES: readonly TechnologyName[] = [
  'Git',
  'GitHub',
  'Postman',
  'Responsive layouts',
  'Clean code',
];

/** The skills that carry most of the work, shown on Home. */
export const MAIN_SKILLS: readonly TechnologyName[] = [
  'Angular',
  'TypeScript',
  'Signals-based state',
  'RxJS / BehaviorSubject',
  'REST APIs',
  'SSR',
  'NestJS',
  'Express',
  'SQL',
  'MongoDB',
  'Ionic / Capacitor',
  'Electron',
];

import type { ProjectId } from '../projects/project';

export interface RoleProject {
  id: ProjectId;
  name: string;
}

export interface WorkRole {
  id: string;
  title: string;
  company: string;
  period: string;
  field: string;
  location: string;
  summary: string;
  environment: string;
  contributions: readonly string[];
  responsibilities: readonly string[];
  technologies: readonly string[];
  practices: readonly string[];
  projects: readonly RoleProject[];
}

export const WORK_ROLES: readonly WorkRole[] = [
  {
    id: 'md-soft-software-engineer',
    title: 'Software Engineer',
    company: 'MD Soft',
    period: 'July to December 2026',
    field: 'Software development',
    location: 'Egypt',
    summary:
      'Built four products during a training period at the company: the admin dashboard of قمة ظفار, the Zubair store, the Tasky task app and a landing page for a hotel app. The work ran from connecting the API to finishing the screen, and to changing the structure when the requirements changed.',
    environment: 'Teamwork through Git on a modular codebase, with shared feature modules and Angular Material.',
    contributions: [
      'Created one data layer, GenericCrudService and ApiDataService, that the feature modules share.',
      'Ended stale screens after a change by giving orders one source of truth with BehaviorSubject.',
      'Moved orders from a pop-up to a page of their own when the requirements changed.',
    ],
    responsibilities: [
      'Built feature modules for dashboards, students, teachers, subjects, reservations, orders, products, and notifications.',
      'Integrated REST data access with HttpClient and reusable CRUD services.',
      'Created reusable tables and action components with Angular Material and CDK Overlay.',
    ],
    technologies: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'HttpClient', 'HTML', 'CSS', 'JavaScript'],
    practices: ['Modular architecture', 'Reusable components', 'Git collaboration'],
    projects: [
      { id: 'qimmat-dhofar', name: 'قمة ظفار' },
      { id: 'zubair', name: 'Zubair' },
      { id: 'tasky', name: 'Tasky' },
      { id: 'hotel', name: 'Hotel (فنادق)' },
    ],
  },
];

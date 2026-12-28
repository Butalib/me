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
    id: 'md-soft-frontend-engineer',
    title: 'Frontend Engineer',
    company: 'MD Soft',
    period: 'July to December 2026',
    field: 'Software development',
    location: 'Egypt',
    summary:
      'Trained at the company on four projects: the admin dashboard of قمة ظفار, the Zubair store, the Tasky task app and a landing page for a hotel app.',
    environment: 'Collaborative Git-based frontend workflow with Angular Material and shared feature modules.',
    contributions: [
      'Centralized CRUD behavior through GenericCrudService and ApiDataService.',
      'Restructured order state around a BehaviorSubject source of truth after a requirements change.',
      'Moved orders from a modal flow to a routed page for a clearer lifecycle.',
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

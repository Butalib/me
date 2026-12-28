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
      'Built four products during a training period at the company: the admin dashboard of قمة ظفار, the Zubair store, the Tasky task app and a landing page for a hotel app. I took each one from the data to the finished screen, and changed the structure when the requirements changed.',
    environment: 'Teamwork through Git on a modular codebase, with shared feature modules and Angular Material.',
    contributions: [
      'Built one data layer that every area shares, so adding a new area takes less work and it behaves like the rest.',
      'Fixed screens that kept old data after a change: orders now have one source, so everyone sees the same status.',
      'Moved orders from a pop-up to a page of their own, so each order has a link staff can open again.',
    ],
    responsibilities: [
      'Built the areas staff work in: dashboards, students, teachers, subjects, reservations, orders, products and notifications.',
      'Connected the screens to the server, so staff add, edit and delete real records.',
      'Built tables and action menus once and reused them, so every page works the same way.',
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

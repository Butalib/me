import { aboutArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const aboutEnglish = {
  heading: 'I build full stack systems that stay understandable.',
  lead: 'I am a full stack developer who turns product requirements into working products: Angular interfaces, NestJS and Express APIs, and SQL and MongoDB databases.',
  portrait: 'Ahmed Kamal smiling at the ITIDA Employment Fair, in front of the Creativa building.',
  storyHeading: 'Professional direction',
  story: [
    'I work across the whole application, because the experience depends on more than screens: reliable APIs, predictable state, and parts with clear responsibilities.',
    'My work spans education, healthcare, commerce and operations. For the pharmacy system I built every part: the screens, the NestJS API, the MongoDB transactions and the desktop app that runs them without internet.',
    'I keep growing through hands-on builds, studying patterns, and revisiting earlier decisions with stronger product and engineering judgment.',
  ],
  principlesHeading: 'Engineering mindset',
  principles: [
    {
      icon: 'target',
      title: 'Understand before building',
      description: 'Understand the actual problem and its constraints before choosing a solution.',
    },
    {
      icon: 'module',
      title: 'Clear responsibilities',
      description: 'Keep modules and components focused on well-defined responsibilities.',
    },
    {
      icon: 'sparkle',
      title: 'Maintainability matters',
      description: 'Prefer understandable, testable, and maintainable solutions over unnecessary complexity.',
    },
    {
      icon: 'scale',
      title: 'Thoughtful trade-offs',
      description:
        'Consider performance, scalability, complexity, and development cost when making technical decisions.',
    },
  ],
  interestsHeading: 'Professional interests',
  interestsLead: 'Areas of software engineering I continue to study, apply, and refine in my work.',
  interests: [
    { icon: 'component', name: 'Angular architecture' },
    { icon: 'cycle', name: 'State management' },
    { icon: 'plug', name: 'REST API integration' },
    { icon: 'server', name: 'Server-side rendering' },
    { icon: 'grid', name: 'Reusable UI systems' },
    { icon: 'idea', name: 'Product-focused engineering' },
  ],
  educationHeading: 'Education',
  education: {
    title: 'Computer Science, MET Academy',
    status: 'In progress',
    description: 'Academic work includes a Kindergarten Management System using C# WinForms and SQL.',
  },
  languagesHeading: 'Languages',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Working proficiency' },
  ],
  offDutyHeading: 'Away from the keyboard, I live by the water.',
  offDuty: [
    {
      icon: 'swim',
      title: 'Swimmer',
      description: 'The pool is where my head goes quiet. No tabs, no notifications, just the next lap.',
    },
    {
      icon: 'lifebuoy',
      title: 'Lifeguard',
      description: 'Watch the whole pool, stay calm, move early. It turns out that works on release day too.',
    },
    {
      icon: 'dumbbell',
      title: 'Gym regular',
      description: 'Nobody gets strong in one session. One more set, one more commit, same idea.',
    },
  ],
  nextAction: 'See my experience',
} as const;

export const aboutCopy: Localized<Translation<typeof aboutEnglish>> = { en: aboutEnglish, ar: aboutArabic };

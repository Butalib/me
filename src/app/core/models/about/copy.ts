import { aboutArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const aboutEnglish = {
  heading: 'I learn your business first. Then I build.',
  lead: 'I am a full stack developer. I build systems that cut manual mistakes, free up your team, and show you how the business is doing.',
  portrait: 'Ahmed Kamal smiling at the ITIDA Employment Fair, in front of the Creativa building.',
  storyHeading: 'What you get from me',
  story: [
    'I take on the whole project: the screens, the server and the database. You talk to one person who sees the full picture and answers for the result.',
    'I built every part of the pharmacy system. Selling carries on when the internet is down, stock updates with every invoice, and medicines close to their expiry date show up before they become a loss. I also trained the staff there to use it. I have also worked on projects in education, healthcare and online stores.',
    'Technology is a means to that end. Today I work with Angular and NestJS, and if your project needs React I can start with it tomorrow. What matters is understanding the problem and solving it well.',
  ],
  principlesHeading: 'How I work with you',
  principles: [
    {
      icon: 'target',
      title: 'I understand before I build',
      description: 'I find the real problem first, so you do not pay for something you do not need.',
    },
    {
      icon: 'module',
      title: 'Every part has one job',
      description: 'When you want a change later, we change that part and the rest keeps working.',
    },
    {
      icon: 'sparkle',
      title: 'It grows with you',
      description: 'The code is clear and organised, so you can add to it, and any developer after me can carry on.',
    },
    {
      icon: 'scale',
      title: 'Decisions you can follow',
      description: 'I weigh speed, cost and the size of your business, and tell you what each choice gains and costs.',
    },
  ],
  interestsHeading: 'What I keep getting better at',
  interestsLead: 'Things I study and practise, because each one comes back to your project.',
  interests: [
    { icon: 'component', name: 'Systems that stay easy to change' },
    { icon: 'cycle', name: 'Screens that always show the latest data' },
    { icon: 'plug', name: 'Connecting one system to another' },
    { icon: 'server', name: 'Sites that open fast and show up in search' },
    { icon: 'grid', name: 'Ready parts that shorten the work' },
    { icon: 'idea', name: 'Thinking about the user before the code' },
  ],
  educationHeading: 'Education',
  education: {
    title: 'Computer Science, MET Academy',
    status: 'In progress',
    description: 'My study projects include a kindergarten management system in C# WinForms and SQL.',
  },
  languagesHeading: 'Languages',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Working proficiency' },
  ],
  offDutyHeading: 'Away from the keyboard, I live by the water. A swimmer and a lifeguard, and it shows in my work.',
  offDuty: [
    {
      icon: 'swim',
      photo: 'Ahmed smiling after a swim, beside the lanes of an indoor pool.',
      title: 'Swimmer',
      description:
        'Swimming taught me to pace myself: I set a goal and hold the same standard to the last metre. Your project gets the same commitment.',
    },
    {
      icon: 'lifebuoy',
      photo: '',
      title: 'Lifeguard',
      description:
        'I took the swimming and lifesaving course at the Egyptian federation. It taught me to notice danger early and act calmly, and that is how I look after a project.',
    },
    {
      icon: 'run',
      photo: '',
      title: 'Runner',
      description:
        'Running taught me to spread my effort, so I finish as strong as I started. I plan your project the same way, from the first step to the finish line.',
    },
    {
      icon: 'ball',
      photo: '',
      title: 'Football player',
      description:
        'Football taught me that the team wins, not one player. I listen, share what I know and pass at the right time, so work with your team keeps moving.',
    },
    {
      icon: 'dumbbell',
      photo: 'Ahmed at the gym, in front of a wall painting of a bodybuilder.',
      title: 'Gym regular',
      description: 'Results come from showing up every day. I deliver the same way: step by step, with progress you can see.',
    },
  ],
  nextAction: 'See my experience',
} as const;

export const aboutCopy: Localized<Translation<typeof aboutEnglish>> = { en: aboutEnglish, ar: aboutArabic };

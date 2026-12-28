import { aiToolsArabic, aiWorkArabic, factRuleArabic, skillFilesArabic, workOrderArabic } from './copy.ar';
import type { SkillFileGroup, SkillFileId } from './skill-files';
import type { Localized, Translation } from '../shared/language';

interface SkillFileText {
  name: string;
  purpose: string;
}

interface SkillFilesText {
  heading: string;
  lead: string;
  rulesAction: string;
  sourceAction: string;
  error: string;
  groups: Readonly<Record<SkillFileGroup, string>>;
  files: Readonly<Record<SkillFileId, SkillFileText>>;
}

export const aiWorkEnglish = {
  heading: 'AI works by my rules. The decisions stay mine.',
  lead: 'You get the speed of AI, and a person who answers for every decision. It works inside rules I wrote: what it may assume, when it has to stop, and what counts as finished.',
  backAction: 'All skills',
  nextAction: 'See the work',
} as const;

export const aiToolsEnglish = {
  heading: 'Which AI tool does your team use? I have probably worked with it.',
  lead: 'I have worked with these assistants and editors, so I can join your team without waiting to learn the tool. My rules stay the same in all of them.',
} as const;

export const workOrderEnglish = {
  heading: 'How a feature gets built',
  lead: 'A large task moves in this order, one small step at a time.',
  assistantLabel: 'The assistant',
  ownerLabel: 'Me',
  steps: [
    {
      icon: 'checklist',
      title: 'Plan',
      assistant: 'Splits the task into small steps that can each be checked, and lists the decisions still open.',
      owner: 'I correct the plan and approve it before any code is written.',
    },
    {
      icon: 'book',
      title: 'Project facts',
      assistant: 'Reads the project and records its stack, structure and conventions, each with the file it came from.',
      owner: 'I answer what the files cannot.',
    },
    {
      icon: 'branch',
      title: 'Decisions',
      assistant: 'Brings two or three options for state, structure or data, with what each one gains and costs.',
      owner: 'I choose. The choice is written down with its reason.',
    },
    {
      icon: 'code',
      title: 'Code',
      assistant: 'Follows the closest existing files and makes the smallest change that does the job.',
      owner: 'The work stops after each step until I say continue.',
    },
    {
      icon: 'shield',
      title: 'Checks',
      assistant: 'Runs the build and the tests, then reports what was checked and what was not.',
      owner: 'I read the report and decide what happens next.',
    },
  ],
} as const;

export const factRuleEnglish = {
  heading: 'The first rule is no guessing',
  lead: 'Everything the assistant relies on has to be one of three things.',
  states: [
    { icon: 'projects', name: 'Found', meaning: 'It is in the project, and the assistant names the file.' },
    { icon: 'speech', name: 'Given', meaning: 'I said it in the conversation.' },
    { icon: 'flag', name: 'Missing', meaning: 'Neither one, so it stops that part and asks me.' },
  ],
  questionHeading: 'Every question arrives in the same shape',
  question: [
    { label: 'Missing', value: 'what is not known' },
    { label: 'Needed because', value: 'what it blocks' },
    { label: 'Options', value: 'A, B, or “tell me”' },
  ],
} as const;

export const skillFilesEnglish: SkillFilesText = {
  heading: 'The skill files',
  lead: 'Each file covers one kind of work, and the assistant reads the ones a task needs. Those about code follow Clean Code by Robert C. Martin. I use them in Pharmacy POS, Zubair, Gelokit and this site. Open any file to read it here.',
  rulesAction: 'Read the main rules',
  sourceAction: 'Open on GitHub',
  error: 'This file could not be loaded. Close it and open it again.',
  groups: {
    process: 'How the work runs',
    code: 'How the code reads',
  },
  files: {
    plan: { name: 'Plan', purpose: 'Turns a large task into steps that survive a new conversation.' },
    'project-context': { name: 'Project context', purpose: 'Keeps the facts of the project in one file, with sources.' },
    state: { name: 'State', purpose: 'Gives every piece of state one owner before any code.' },
    architecture: { name: 'Architecture', purpose: 'Decides where code belongs and what may depend on what.' },
    ui: { name: 'UI', purpose: 'Covers semantic HTML, design tokens, loading states and right to left layouts.' },
    implementation: { name: 'Implementation', purpose: 'Keeps changes small and in the style of the project.' },
    verify: { name: 'Verify', purpose: 'Allows the word “done” only for what was run or read.' },
    'clean-code-naming': { name: 'Naming', purpose: 'Names that say what a thing is or does.' },
    'clean-code-functions': { name: 'Functions', purpose: 'Small functions that do one thing.' },
    'clean-code-classes': { name: 'Classes', purpose: 'One responsibility, and one reason to change.' },
    'clean-code-objects-and-data-structures': {
      name: 'Objects and data',
      purpose: 'Objects hide their data, and data structures stay plain.',
    },
    'clean-code-error-handling': { name: 'Error handling', purpose: 'Errors that say what failed, and why.' },
    'clean-code-comments': { name: 'Comments', purpose: 'Clear code first. A comment only for what code cannot say.' },
  },
};

export const aiWorkCopy: Localized<Translation<typeof aiWorkEnglish>> = { en: aiWorkEnglish, ar: aiWorkArabic };

export const aiToolsCopy: Localized<Translation<typeof aiToolsEnglish>> = { en: aiToolsEnglish, ar: aiToolsArabic };

export const workOrderCopy: Localized<Translation<typeof workOrderEnglish>> = { en: workOrderEnglish, ar: workOrderArabic };

export const factRuleCopy: Localized<Translation<typeof factRuleEnglish>> = { en: factRuleEnglish, ar: factRuleArabic };

export const skillFilesCopy: Localized<Translation<typeof skillFilesEnglish>> = { en: skillFilesEnglish, ar: skillFilesArabic };

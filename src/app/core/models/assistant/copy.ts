import { assistantArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const assistantEnglish = {
  openAction: 'Ask about my work',
  lead: 'What do you want to know? Ask about my projects, how I work, or what I can build for you.',
  startersLabel: 'Questions to start with',
  starters: [
    'What can Ahmed build for my business?',
    'What did he do for the pharmacy?',
    'How do we start working together?',
  ],
  conversationLabel: 'Conversation',
  questionLabel: 'Your question',
  askAction: 'Ask',
  pending: 'Writing the answer…',
  failed: 'The answer did not arrive. Wait a minute, then try again.',
  retryAction: 'Try again',
  resting: 'The assistant has used up its answers for today. Ask me on WhatsApp and I will answer you myself.',
  note: 'AI answers from the text of this site, and it can be wrong. For anything that matters, ask me.',
  whatsAppAction: 'Ask me on WhatsApp',
  greeting: 'Hello Ahmed, I have a question.',
  close: 'Close',
} as const;

export const assistantCopy: Localized<Translation<typeof assistantEnglish>> = { en: assistantEnglish, ar: assistantArabic };

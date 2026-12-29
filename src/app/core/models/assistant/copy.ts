import { assistantArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const assistantEnglish = {
  openAction: 'Ask the AI assistant about Ahmed',
  heading: 'In a hurry? Ask here.',
  lead: 'Say what you need, or ask about Ahmed, his projects and how he can help you. AI answers in seconds.',
  startersLabel: 'Questions to start with',
  starters: [
    'What can Ahmed build for my business?',
    'How has he helped different businesses?',
    'How do we start working together?',
  ],
  conversationLabel: 'Conversation',
  questionLabel: 'Write your question',
  askAction: 'Send the question',
  pending: 'Writing the answer…',
  failed: 'The answer did not arrive. Wait a minute, then try again.',
  retryAction: 'Try again',
  resting:
    'The assistant has used up its answers for today. Write to Ahmed on WhatsApp and he will answer you himself.',
  note: 'AI can be wrong. Leave out private details.',
  whatsAppAction: 'Ask Ahmed on WhatsApp',
  greeting: 'Hello Ahmed, I have a question.',
  close: 'Close',
} as const;

export const assistantCopy: Localized<Translation<typeof assistantEnglish>> = {
  en: assistantEnglish,
  ar: assistantArabic,
};

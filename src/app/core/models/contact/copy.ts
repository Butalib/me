import { profile } from '../profile/profile';
import { contactArabic, messageFormArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const contactEnglish = {
  heading: "Tell me what your business needs.",
  lead: 'Describe the problem and I will tell you how I would solve it. I am open to freelance projects and full stack roles.',
  portrait: 'Ahmed with a slight smile, in a white shirt with an embroidered collar line',
  email: 'Email',
  phone: 'Phone',
  github: 'GitHub',
  linkedIn: 'LinkedIn',
  cv: 'CV',
  cvAction: 'Download PDF',
  location: 'Location',
  place: profile.location,
} as const;

export const messageFormEnglish = {
  heading: 'Write to me on WhatsApp',
  lead: 'Two lines about your work are enough to start. WhatsApp opens with your message written, and you press send.',
  name: 'Your name',
  nameError: 'Write your name so I know who I am talking to.',
  message: 'What do you need?',
  messageHint: 'For example: a system for my shop that follows sales and stock.',
  messageError: 'Write a line about what you need.',
  action: 'Open WhatsApp',
  compose: (name: string, message: string): string => `Hello Ahmed, I am ${name}.\n\n${message}`,
} as const;

export const contactCopy: Localized<Translation<typeof contactEnglish>> = { en: contactEnglish, ar: contactArabic };

export const messageFormCopy: Localized<Translation<typeof messageFormEnglish>> = { en: messageFormEnglish, ar: messageFormArabic };

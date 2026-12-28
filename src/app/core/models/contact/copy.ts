import { profile } from '../profile/profile';
import { contactArabic } from './copy.ar';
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

export const contactCopy: Localized<Translation<typeof contactEnglish>> = { en: contactEnglish, ar: contactArabic };

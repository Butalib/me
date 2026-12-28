import { profile } from '../profile/profile';
import { contactArabic } from './copy.ar';
import type { Localized, Translation } from '../shared/language';

export const contactEnglish = {
  heading: "Let's build something useful.",
  lead: 'Open to full stack roles, freelance projects, and product conversations.',
  portrait: 'Ahmed at the gym, in front of a wall painting of a bodybuilder',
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

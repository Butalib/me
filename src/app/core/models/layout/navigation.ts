import type { IconName } from '../shared/icon';
import type { Localized } from '../shared/language';

export interface NavigationItem {
  label: Localized<string>;
  path: string;
  icon: IconName;
}

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: { en: 'Home', ar: 'الرئيسية' }, path: '/', icon: 'home' },
  { label: { en: 'Projects', ar: 'المشاريع' }, path: '/projects', icon: 'projects' },
  { label: { en: 'About', ar: 'عني' }, path: '/about', icon: 'person' },
  { label: { en: 'Experience', ar: 'الخبرة' }, path: '/experience', icon: 'briefcase' },
  { label: { en: 'Skills', ar: 'المهارات' }, path: '/skills', icon: 'sliders' },
  { label: { en: 'Contact', ar: 'تواصل' }, path: '/contact', icon: 'mail' },
];

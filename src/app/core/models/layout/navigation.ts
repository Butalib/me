import type { IconName } from '../shared/icon';

export interface NavigationItem {
  label: string;
  path: string;
  icon: IconName;
}

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Projects', path: '/projects', icon: 'projects' },
  { label: 'About', path: '/about', icon: 'person' },
  { label: 'Experience', path: '/experience', icon: 'briefcase' },
  { label: 'Skills', path: '/skills', icon: 'sliders' },
  { label: 'Contact', path: '/contact', icon: 'mail' },
];

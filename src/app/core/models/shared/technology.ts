import type { IconName } from './icon';
import type { Localized } from './language';

export const TECHNOLOGY_ICONS = {
  Angular: 'component',
  React: 'cycle',
  TypeScript: 'types',
  JavaScript: 'braces',
  HTML5: 'markup',
  'CSS3 / SCSS': 'brush',
  'Angular Material / CDK': 'grid',
  'Tailwind CSS': 'wind',
  Bootstrap: 'layers',
  'Chart.js': 'growth',
  'Signals-based state': 'signal',
  'RxJS / BehaviorSubject': 'stream',
  'Reactive Forms': 'form',
  'REST APIs': 'plug',
  'Angular HttpClient': 'transfer',
  'Auth interceptors': 'shield',
  'JSON Server': 'braces',
  SSR: 'server',
  'Ionic / Capacitor': 'phone',
  Electron: 'window',
  NestJS: 'module',
  Express: 'bolt',
  SQL: 'table',
  MongoDB: 'database',
  Git: 'branch',
  GitHub: 'code',
  Postman: 'send',
  'Responsive layouts': 'devices',
  'Clean code': 'sparkle',
  Claude: 'sparkle',
  Codex: 'braces',
  'GitHub Copilot': 'branch',
  Cursor: 'window',
  Antigravity: 'idea',
  Zed: 'bolt',
  'Android Studio': 'phone',
} satisfies Record<string, IconName>;

export type TechnologyName = keyof typeof TECHNOLOGY_ICONS;

/** Names that are ordinary words. The others are product names and stay as they are. */
export const TECHNOLOGY_LABELS: Localized<Partial<Record<TechnologyName, string>>> = {
  en: {},
  ar: {
    'Signals-based state': 'إدارة الحالة بـ Signals',
    'Responsive layouts': 'تصميم لكل المقاسات',
    'Clean code': 'كود نضيف',
  },
};

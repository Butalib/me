import siteConfig from '../../../../site.config.json';

/** The address of the live site, without a slash at the end. Empty until the domain is connected. */
export const SITE_ORIGIN: string = siteConfig.origin;
export const SITE_NAME = 'Ahmed Kamal Abotalib';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Path of a 1200 by 630 picture shown when the page is shared. */
  image: string;
  isListed: boolean;
}

export const HOME_IMAGE = '/og/home.jpg';

export const PAGE_DESCRIPTIONS: Readonly<Record<string, string>> = {
  '/': 'Portfolio of Ahmed Kamal Abotalib, a full stack developer in Egypt who builds web applications with Angular, NestJS, SQL and MongoDB.',
  '/projects':
    'Ten projects by Ahmed Kamal Abotalib: a pharmacy point of sale, online stores, dashboards and a cinema booking system, with screens and decisions.',
  '/about':
    'About Ahmed Kamal Abotalib: full stack developer, how I build applications, my studies at MET Academy, and my life away from the keyboard.',
  '/experience':
    'Experience of Ahmed Kamal Abotalib at MD Soft, July to December 2026: an admin dashboard, an online store, a task app and a landing page.',
  '/skills':
    'Skills of Ahmed Kamal Abotalib, from Angular and TypeScript to NestJS, SQL and MongoDB, and the projects that use each one.',
  '/contact':
    'Contact Ahmed Kamal Abotalib by email, phone or LinkedIn about full stack roles and freelance projects, or download my CV.',
};

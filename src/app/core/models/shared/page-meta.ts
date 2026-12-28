import siteConfig from '../../../../site.config.json';
import type { Language, Localized } from './language';

/** The address of the live site, without a slash at the end. Empty until the domain is connected. */
export const SITE_ORIGIN: string = siteConfig.origin;
export const SITE_NAME = 'Ahmed Kamal Abotalib';

export interface PageMeta {
  title: string;
  description: string;
  language: Language;
  /** The address without its language, such as `/about`. */
  pagePath: string;
  /** Path of a 1200 by 630 picture shown when the page is shared. */
  image: string;
  isListed: boolean;
}

export const HOME_IMAGE = '/og/home.jpg';

interface PageText {
  title: string;
  description: string;
}

interface MetaTexts {
  pages: Readonly<Record<string, PageText>>;
  missingTitle: string;
  projectTitle: (title: string, category: string) => string;
}

export const META_TEXTS: Localized<MetaTexts> = {
  en: {
    pages: {
      '/': {
        title: 'Ahmed Kamal Abotalib, full stack developer in Egypt',
        description:
          'Portfolio of Ahmed Kamal Abotalib, a full stack developer in Egypt who builds web applications with Angular, NestJS, SQL and MongoDB.',
      },
      '/projects': {
        title: 'Web projects by Ahmed Kamal Abotalib',
        description:
          'Ten projects by Ahmed Kamal Abotalib: a pharmacy point of sale, online stores, dashboards and a cinema booking system, with screens and decisions.',
      },
      '/about': {
        title: 'About Ahmed Kamal Abotalib, full stack developer',
        description:
          'About Ahmed Kamal Abotalib: full stack developer, how I build applications, my studies at MET Academy, and my life away from the keyboard.',
      },
      '/experience': {
        title: 'Experience at MD Soft, Ahmed Kamal Abotalib',
        description:
          'Experience of Ahmed Kamal Abotalib at MD Soft, July to December 2026: an admin dashboard, an online store, a task app and a landing page.',
      },
      '/skills': {
        title: 'Full stack skills, Ahmed Kamal Abotalib',
        description:
          'Skills of Ahmed Kamal Abotalib, from Angular and TypeScript to NestJS, SQL and MongoDB, and the projects that use each one.',
      },
      '/contact': {
        title: 'Contact Ahmed Kamal Abotalib',
        description:
          'Contact Ahmed Kamal Abotalib by email, phone or LinkedIn about full stack roles and freelance projects, or download my CV.',
      },
    },
    missingTitle: 'Page not found, Ahmed Kamal Abotalib',
    projectTitle: (title, category) => `${title}, ${category.toLowerCase()} by Ahmed Kamal Abotalib`,
  },
  ar: {
    pages: {
      '/': {
        title: 'أحمد كمال، مطور Full Stack في مصر',
        description: 'معرض أعمال أحمد كمال، مطور Full Stack في مصر، يبني تطبيقات الويب بـ Angular وNestJS وSQL وMongoDB.',
      },
      '/projects': {
        title: 'مشاريع الويب، أحمد كمال',
        description:
          'عشرة مشاريع لأحمد كمال: نقطة بيع لصيدلية، ومتاجر إلكترونية، ولوحات تحكم، ونظام حجز سينما، بالشاشات والقرارات وراءها.',
      },
      '/about': {
        title: 'عن أحمد كمال، مطور Full Stack',
        description: 'عن أحمد كمال: مطور Full Stack، وطريقتي في بناء التطبيقات، ودراستي في MET Academy، وحياتي بعيدًا عن لوحة المفاتيح.',
      },
      '/experience': {
        title: 'الخبرة في MD Soft، أحمد كمال',
        description: 'خبرة أحمد كمال في MD Soft من يوليو إلى ديسمبر 2026: لوحة تحكم، ومتجر إلكتروني، وتطبيق مهام، وصفحة هبوط.',
      },
      '/skills': {
        title: 'مهارات Full Stack، أحمد كمال',
        description: 'مهارات أحمد كمال، من Angular وTypeScript إلى NestJS وSQL وMongoDB، والمشاريع التي استُخدمت فيها كل مهارة.',
      },
      '/contact': {
        title: 'تواصل مع أحمد كمال',
        description: 'تواصل مع أحمد كمال بالبريد أو الهاتف أو LinkedIn بخصوص وظائف Full Stack والمشاريع الحرة، أو حمّل سيرته الذاتية.',
      },
    },
    missingTitle: 'الصفحة غير موجودة، أحمد كمال',
    projectTitle: (title, category) => `${title}، ${category}، أحمد كمال`,
  },
};

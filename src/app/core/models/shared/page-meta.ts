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
          'Ahmed Kamal Abotalib, a full stack developer in Egypt, builds systems that save businesses time: points of sale, online stores, dashboards and websites.',
      },
      '/projects': {
        title: 'Web projects by Ahmed Kamal Abotalib',
        description:
          'Ten projects by Ahmed Kamal Abotalib: a pharmacy point of sale, online stores, dashboards and a cinema system. See what each one makes easier.',
      },
      '/about': {
        title: 'About Ahmed Kamal Abotalib, full stack developer',
        description:
          'About Ahmed Kamal Abotalib, a full stack developer who learns the business first, then builds. Also a swimmer and a trained lifeguard.',
      },
      '/experience': {
        title: 'Experience at MD Soft, Ahmed Kamal Abotalib',
        description:
          'Experience of Ahmed Kamal Abotalib at MD Soft, July to December 2026: an admin dashboard, an online store, a task app and a landing page.',
      },
      '/skills': {
        title: 'Skills and tools, Ahmed Kamal Abotalib',
        description:
          'Tools Ahmed Kamal Abotalib works with, from Angular and React to NestJS, SQL and MongoDB, the projects that use them, and his personal skills.',
      },
      '/skills/ai': {
        title: 'How I work with AI, Ahmed Kamal Abotalib',
        description:
          'How Ahmed Kamal Abotalib builds software with AI: written rules, small steps, no guessing, and decisions that stay with the developer.',
      },
      '/contact': {
        title: 'Contact Ahmed Kamal Abotalib',
        description:
          'Contact Ahmed Kamal Abotalib by email, phone or LinkedIn about a system for your business or a full stack role, or download the CV.',
      },
    },
    missingTitle: 'Page not found, Ahmed Kamal Abotalib',
    projectTitle: (title, category) => `${title}, ${category.toLowerCase()} by Ahmed Kamal Abotalib`,
  },
  ar: {
    pages: {
      '/': {
        title: 'أحمد كمال، مطور Full Stack في مصر',
        description: 'أحمد كمال، مطور Full Stack في مصر، بيبني سيستم يوفّر وقت شغلك: نقطة بيع، ومتاجر أونلاين، ولوحات تحكم، ومواقع.',
      },
      '/projects': {
        title: 'مشاريع الويب، أحمد كمال',
        description:
          'عشرة مشاريع لأحمد كمال: نقطة بيع لصيدلية، ومتاجر إلكترونية، ولوحات تحكم، وسيستم حجز سينما، بشاشاتهم وكل شاشة بتسهّل إيه.',
      },
      '/about': {
        title: 'عن أحمد كمال، مطور Full Stack',
        description: 'أحمد كمال، مطور Full Stack بيفهم شغلك الأول وبعدها بيبني. وكمان سبّاح ومنقذ.',
      },
      '/experience': {
        title: 'الخبرة في MD Soft، أحمد كمال',
        description: 'خبرة أحمد كمال في MD Soft من يوليو لديسمبر 2026: لوحة تحكم، ومتجر أونلاين، وتطبيق مهام، وصفحة تعريفية.',
      },
      '/skills': {
        title: 'المهارات والأدوات، أحمد كمال',
        description: 'الأدوات اللي أحمد كمال بيشتغل بيها، من Angular وReact لحد NestJS وSQL وMongoDB، والمشاريع اللي استخدمها فيها، ومهاراته الشخصية.',
      },
      '/skills/ai': {
        title: 'إزاي بشتغل مع الـ AI، أحمد كمال',
        description: 'إزاي أحمد كمال بيبني السيستم مع الذكاء الاصطناعي: قواعد مكتوبة، وخطوات صغيرة، من غير تخمين، والقرار قراره.',
      },
      '/contact': {
        title: 'تواصل مع أحمد كمال',
        description: 'كلّم أحمد كمال بالإيميل أو التليفون أو LinkedIn عن سيستم لشغلك أو وظيفة Full Stack، أو حمّل الـ CV.',
      },
    },
    missingTitle: 'الصفحة مش موجودة، أحمد كمال',
    projectTitle: (title, category) => `${title}، ${category}، أحمد كمال`,
  },
};

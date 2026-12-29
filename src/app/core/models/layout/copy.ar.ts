import type { Translation } from '../shared/language';
import type { footerEnglish, layoutEnglish, notFoundEnglish } from './copy';

export const layoutArabic: Translation<typeof layoutEnglish> = {
  skipLink: 'روح للمحتوى',
  navigationLabel: 'القايمة الرئيسية',
  nextPageLabel: 'الصفحة اللي بعدها',
  toTopLabel: 'اطلع لأول الصفحة',
  brand: 'أحمد كمال',
  homeLabel: 'أحمد كمال، الصفحة الرئيسية',
  soundOn: 'الصوت شغال',
  soundOff: 'الصوت مقفول',
  useLight: 'شغّل الثيم الفاتح',
  useDark: 'شغّل الثيم الغامق',
  otherLanguage: 'EN',
  otherLanguageLabel: 'EN, read this page in English',
};

export const footerArabic: Translation<typeof footerEnglish> = {
  heading: 'احكي لي شغلك ماشي إزاي، وأنا أبني لك السيستم اللي يسهّله.',
  action: 'كلّمني على واتساب',
  greeting: 'أهلًا أحمد، عايز أتكلم معاك عن سيستم لشغلي.',
  pages: 'الصفحات',
  pagesLabel: 'كل الصفحات',
  contact: 'توصل لي إزاي',
  whatsApp: 'واتساب',
  cv: 'حمّل الـ CV',
  name: 'أحمد كمال',
};

export const notFoundArabic: Translation<typeof notFoundEnglish> = {
  heading: 'الصفحة دي مش موجودة.',
  action: 'ارجع للرئيسية',
};

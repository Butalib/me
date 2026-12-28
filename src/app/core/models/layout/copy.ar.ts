import type { Translation } from '../shared/language';
import type { layoutEnglish, notFoundEnglish } from './copy';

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

export const notFoundArabic: Translation<typeof notFoundEnglish> = {
  heading: 'الصفحة دي مش موجودة.',
  action: 'ارجع للرئيسية',
};

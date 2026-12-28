import type { Translation } from '../shared/language';
import type { layoutEnglish, notFoundEnglish } from './copy';

export const layoutArabic: Translation<typeof layoutEnglish> = {
  skipLink: 'انتقل إلى المحتوى',
  navigationLabel: 'التنقل الرئيسي',
  nextPageLabel: 'الصفحة التالية',
  brand: 'أحمد كمال',
  homeLabel: 'أحمد كمال، الصفحة الرئيسية',
  soundOn: 'الصوت يعمل',
  soundOff: 'الصوت متوقف',
  useLight: 'استخدم المظهر الفاتح',
  useDark: 'استخدم المظهر الداكن',
  otherLanguage: 'EN',
  otherLanguageLabel: 'EN, read this page in English',
};

export const notFoundArabic: Translation<typeof notFoundEnglish> = {
  heading: 'هذه الصفحة غير موجودة.',
  action: 'اذهب إلى الرئيسية',
};

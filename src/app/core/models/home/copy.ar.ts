import type { Translation } from '../shared/language';
import type { experienceEnglish, featuredEnglish, heroEnglish, toolsEnglish } from './copy';

export const heroArabic: Translation<typeof heroEnglish> = {
  heading: 'ببني سيستم ينظم شغلك ويوفر وقتك.',
  lead: 'أنا أحمد كمال، مطور Full\u00a0Stack من مصر. بفهم شغلك ماشي إزاي، وبعدها ببني السيستم كله على مقاسه.',
  projectsAction: 'شوف مشاريعي',
  contactAction: 'كلّمني',
  cvAction: 'حمّل الـ CV',
};

export const featuredArabic: Translation<typeof featuredEnglish> = {
  heading: 'مشاريع بتحل مشكلة حقيقية.',
  error: 'المشاريع ما حمّلتش. حدّث الصفحة وجرّب تاني.',
  empty: 'لسه مفيش مشاريع هنا.',
  allAction: 'كل المشاريع',
};

export const toolsArabic: Translation<typeof toolsEnglish> = {
  heading: 'الأدوات اللي بشتغل بيها',
  allAction: 'كل المهارات، واستخدمتها فين',
  aiAction: 'إزاي بشتغل مع الـ AI',
};

export const experienceArabic: Translation<typeof experienceEnglish> = {
  heading: 'اللي بنيته في MD Soft.',
  duration: 'من يوليو لديسمبر 2026',
  summary:
    'أربع منتجات في فترة تدريب واحدة: لوحة تحكم قمة ظفار، ومتجر أونلاين، وتطبيق مهام، وصفحة تعريفية. في لوحة التحكم بنيت تمن أقسام، فالفريق بيتابع الطلبات والحجوزات والطلاب من مكان واحد. ولما المتطلبات اتغيرت، عدّلت مسار الطلبات عشان يناسبها.',
  pageAction: 'شوف بنيت إيه هناك',
};

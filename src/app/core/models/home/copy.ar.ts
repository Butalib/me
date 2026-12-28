import type { Translation } from '../shared/language';
import type { experienceEnglish, featuredEnglish, heroEnglish, toolsEnglish } from './copy';

export const heroArabic: Translation<typeof heroEnglish> = {
  heading: 'أبني منتجات Full\u00a0Stack يُعتمد عليها.',
  lead: 'أنا أحمد كمال، مطور Full Stack في مصر. أبني منتجات كاملة، من واجهات Angular إلى NestJS وقواعد البيانات.',
  projectsAction: 'شاهد مشاريعي',
  contactAction: 'تواصل معي',
  cvAction: 'حمّل سيرتي الذاتية',
};

export const featuredArabic: Translation<typeof featuredEnglish> = {
  heading: 'منتجات مبنية على طريقة عمل حقيقية.',
  error: 'تعذر تحميل المشاريع. حدّث الصفحة وحاول مرة أخرى.',
  empty: 'لا توجد مشاريع للعرض بعد.',
  allAction: 'كل المشاريع',
};

export const toolsArabic: Translation<typeof toolsEnglish> = {
  heading: 'الأدوات التي أعمل بها',
  allAction: 'كل المهارات، وأين استخدمتها',
};

export const experienceArabic: Translation<typeof experienceEnglish> = {
  heading: 'أبني منتجات في MD Soft.',
  duration: 'من يوليو إلى ديسمبر 2026',
  summary:
    'أربعة منتجات في فترة تدريب واحدة: لوحة تحكم قمة ظفار، ومتجر إلكتروني، وتطبيق مهام، وصفحة هبوط. في لوحة التحكم بنيت ثمانية أقسام من الربط بالـ API حتى الشاشة، وأنشأت طبقة البيانات المشتركة بينها، وأعدت بناء مسار الطلبات حين تغيرت متطلباته.',
  pageAction: 'ما الذي بنيته هناك',
};

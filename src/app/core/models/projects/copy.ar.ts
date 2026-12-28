import type { Translation } from '../shared/language';
import type { projectEnglish, projectsEnglish } from './copy';

export const projectsArabic: Translation<typeof projectsEnglish> = {
  heading: 'شوف بنيت إيه، وبيفيد مين.',
  lead: 'افتح أي مشروع واتفرّج على شاشاته، وشوف كل شاشة بتسهّل إيه، وليه بنيته بالطريقة دي.',
  listHeading: 'كل المشاريع',
  error: 'المشاريع ما حمّلتش. حدّث الصفحة وجرّب تاني.',
  empty: 'لسه مفيش مشاريع هنا.',
  nextAction: 'شوف مهاراتي',
};

export const projectArabic: Translation<typeof projectEnglish> = {
  allProjects: 'كل المشاريع',
  sourceCode: 'الكود',
  live: 'افتح الموقع',
  private: 'مشروع خاص، ولو حابب تشوفه كلّمني',
  missing: 'المشروع ده مش موجود.',
  error: 'المشروع ما حمّلش. حدّث الصفحة وجرّب تاني.',
  demoHeading: 'جولة جوه المشروع',
  demoSteps: 'الشاشات',
  previous: 'الشاشة اللي فاتت',
  next: 'الشاشة اللي بعدها',
  enlarge: 'كبّر الشاشة',
  close: 'اقفل',
  viewerLabel: 'الشاشة مكبرة',
  technologiesHeading: 'التقنيات',
  decisionsHeading: 'أهم القرارات وفايدتها',
  structureHeading: 'تقسيم المشروع',
  stateHeading: 'إدارة الحالة',
  flowLabel: 'التغيير بيمشي إزاي',
};

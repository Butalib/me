import type { Translation } from '../shared/language';
import type { projectEnglish, projectsEnglish } from './copy';

export const projectsArabic: Translation<typeof projectsEnglish> = {
  heading: 'مشاريع بنيتها، وما وراءها.',
  lead: 'افتح أي مشروع لترى شاشاته، والقرارات التي بُني عليها، وتقسيمه، وطريقة إدارة الحالة فيه.',
  listHeading: 'كل المشاريع',
  error: 'تعذر تحميل المشاريع. حدّث الصفحة وحاول مرة أخرى.',
  empty: 'لا توجد مشاريع للعرض بعد.',
  nextAction: 'شاهد مهاراتي',
};

export const projectArabic: Translation<typeof projectEnglish> = {
  allProjects: 'كل المشاريع',
  sourceCode: 'الكود المصدري',
  live: 'افتح الموقع',
  private: 'مشروع خاص، والعرض عند الطلب',
  missing: 'هذا المشروع غير موجود.',
  error: 'تعذر تحميل المشروع. حدّث الصفحة وحاول مرة أخرى.',
  demoHeading: 'جولة داخل المشروع',
  demoSteps: 'الشاشات',
  previous: 'الشاشة السابقة',
  next: 'الشاشة التالية',
  enlarge: 'كبّر هذه الشاشة',
  close: 'إغلاق',
  viewerLabel: 'الشاشة مكبرة',
  technologiesHeading: 'التقنيات',
  decisionsHeading: 'أهم القرارات',
  structureHeading: 'تقسيم المشروع',
  stateHeading: 'إدارة الحالة',
  flowLabel: 'كيف ينتقل التغيير',
};

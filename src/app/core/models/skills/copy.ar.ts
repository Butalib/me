import type { Translation } from '../shared/language';
import type { skillBoardEnglish, skillsEnglish } from './copy';

export const skillsArabic: Translation<typeof skillsEnglish> = {
  heading: 'الأدوات والتقنيات التي أبني بها.',
  lead: 'ما أستخدمه لبناء تطبيقات كاملة، من شاشات Angular إلى الواجهات البرمجية وقواعد البيانات.',
  practicesHeading: 'أدوات وأسلوب عمل',
  nextAction: 'شاهد المشاريع',
};

export const skillBoardArabic: Translation<typeof skillBoardEnglish> = {
  heading: 'المهارات حسب المشروع',
  hint: 'اختر مشروعًا لترى أي هذه المهارات يستخدم.',
  projectsLabel: 'المشاريع',
  describeProject: (name, count) => `عدد المهارات المستخدمة في ${name}: ${count}.`,
  countProjects,
  error: 'تعذر تحميل المهارات. حدّث الصفحة وحاول مرة أخرى.',
  empty: 'لا توجد مهارات للعرض بعد.',
};

function countProjects(count: number): string {
  if (count === 1) {
    return 'مشروع واحد';
  }
  if (count === 2) {
    return 'مشروعان';
  }
  return count <= 10 ? `${count} مشاريع` : `${count} مشروعًا`;
}

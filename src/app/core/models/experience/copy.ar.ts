import type { Translation } from '../shared/language';
import type { experiencePageEnglish, roleEnglish } from './copy';

export const experiencePageArabic: Translation<typeof experiencePageEnglish> = {
  heading: 'بنيت إيه، وسهّل إيه.',
  lead: 'شغل مع شركة MD Soft، وأنظمة لعملاء فريلانس، ومنتجات بتاعتي.',
  growthHeading: 'بطوّر نفسي دايمًا',
  growth:
    'بذاكر تصميم الأنظمة وقواعد البيانات، وبرجع لمشاريعي القديمة أحسّنها. وكل مشروع جديد بيبدأ من اللي اتعلمته في اللي قبله.',
  nextAction: 'شوف مهاراتي',
};

export const roleArabic: Translation<typeof roleEnglish> = {
  at: 'في',
  separator: '، ',
  contributions: 'أهم اللي قدمته',
  responsibilities: 'اللي كنت مسؤول عنه',
  technologies: 'التقنيات',
  practices: 'طريقة الشغل',
  period: 'الفترة',
  field: 'المجال',
  location: 'المكان',
  projects: 'مشاريع اشتغلت عليها',
  error: 'الخبرة ما حمّلتش. حدّث الصفحة وجرّب تاني.',
  empty: 'الخبرة هتظهر هنا.',
};

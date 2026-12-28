import type { Translation } from '../shared/language';
import type { experiencePageEnglish, roleEnglish } from './copy';

export const experiencePageArabic: Translation<typeof experiencePageEnglish> = {
  heading: 'منتجات بنيتها من البيانات إلى الشاشة.',
  lead: 'عمل مع شركة MD Soft، وأنظمة لعملاء بالعمل الحر، ومنتجات خاصة بي.',
  growthHeading: 'تطور هندسي مستمر',
  growth:
    'خارج الأدوار الرسمية، أواصل تقوية أساسياتي بالتدرب العملي على تصميم الأنظمة، والقراءة في البنية البرمجية وهندسة قواعد البيانات، ومراجعة قراراتي الهندسية السابقة في مشاريع عملية.',
  nextAction: 'شاهد مهاراتي',
};

export const roleArabic: Translation<typeof roleEnglish> = {
  at: 'في',
  separator: '، ',
  contributions: 'أهم ما قدمته',
  responsibilities: 'المسؤوليات',
  technologies: 'التقنيات',
  practices: 'أسلوب العمل',
  period: 'الفترة',
  field: 'المجال',
  location: 'المكان',
  projects: 'مشاريع عملت عليها',
  error: 'تعذر تحميل الخبرة. حدّث الصفحة وحاول مرة أخرى.',
  empty: 'ستظهر الخبرة المهنية هنا.',
};

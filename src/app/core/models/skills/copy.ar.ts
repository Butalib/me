import type { Translation } from '../shared/language';
import type { skillBoardEnglish, skillsEnglish } from './copy';

export const skillsArabic: Translation<typeof skillsEnglish> = {
  heading: 'بختار الأداة اللي تناسب مشروعك.',
  lead: 'دي الأدوات اللي بشتغل بيها، والمشاريع اللي استخدمتها فيها. والمشروع هو اللي بيحدد الأداة.',
  traitsHeading: 'مهاراتي الشخصية',
  traits: [
    {
      icon: 'puzzle',
      title: 'بحل المشكلات',
      description: 'بدوّر على سبب المشكلة وبحلها من أصلها، عشان ما ترجعش تاني.',
    },
    {
      icon: 'bolt',
      title: 'سريع التعلم',
      description: 'لو مشروعك محتاج أداة جديدة، بتعلمها وببدأ أشتغل بيها بسرعة.',
    },
    {
      icon: 'clock',
      title: 'صبور',
      description: 'بسمعك للآخر، وبرجع للتفصيلة كذا مرة لحد ما تظبط.',
    },
    {
      icon: 'growth',
      title: 'طموح',
      description: 'عايز كل مشروع بسلّمه يبقى أحسن من اللي قبله.',
    },
  ],
  practicesHeading: 'أدوات وطريقة شغل',
  aiAction: 'إزاي بشتغل مع الـ AI',
  nextAction: 'شوف المشاريع',
};

export const skillBoardArabic: Translation<typeof skillBoardEnglish> = {
  heading: 'المهارات حسب المشروع',
  hint: 'اختار مشروع وشوف استخدمت فيه إيه.',
  projectsLabel: 'المشاريع',
  describeProject: (name, count) => `استخدمت في ${name} ${count} من المهارات دي.`,
  countProjects,
  error: 'المهارات ما حمّلتش. حدّث الصفحة وجرّب تاني.',
  empty: 'لسه مفيش مهارات هنا.',
};

function countProjects(count: number): string {
  if (count === 1) {
    return 'مشروع واحد';
  }
  if (count === 2) {
    return 'مشروعين';
  }
  return count <= 10 ? `${count} مشاريع` : `${count} مشروع`;
}

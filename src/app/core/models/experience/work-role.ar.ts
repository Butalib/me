import { ARABIC_PROJECT_TEXTS } from '../projects/projects.ar';
import { WORK_ROLES, type WorkRole } from './work-role';

type WorkRoleText = Pick<
  WorkRole,
  'title' | 'period' | 'field' | 'location' | 'summary' | 'environment' | 'contributions' | 'responsibilities' | 'practices'
>;

const ARABIC_ROLE_TEXTS: Readonly<Record<string, WorkRoleText>> = {
  'md-soft-software-engineer': {
    title: 'مهندس برمجيات',
    period: 'من يوليو لديسمبر 2026',
    field: 'تطوير البرمجيات',
    location: 'مصر',
    summary:
      'بنيت أربع منتجات في فترة تدريب في الشركة: لوحة تحكم قمة ظفار، ومتجر Zubair، وتطبيق المهام Tasky، وصفحة تعريفية لتطبيق فنادق. كل منتج مشيت بيه من البيانات لحد الشاشة النهائية، وعدّلت تقسيمه لما المتطلبات اتغيرت.',
    environment: 'شغل جماعي على Git، على كود متقسم لأجزاء مشتركة بـ Angular Material.',
    contributions: [
      'بنيت طبقة بيانات واحدة لكل الأقسام، فأي قسم جديد بياخد شغل أقل وبيشتغل زي الباقي.',
      'حليت مشكلة الشاشات اللي كانت بتفضل على بيانات قديمة: بقى للطلبات مصدر واحد، والكل شايف نفس الحالة.',
      'نقلت الطلب من نافذة صغيرة لصفحة لوحده، فبقى لكل طلب لينك الموظف يقدر يرجع له.',
    ],
    responsibilities: [
      'بنيت الأقسام اللي الموظفين بيشتغلوا عليها: لوحات التحكم، والطلاب، والمعلمين، والمواد، والحجوزات، والطلبات، والمنتجات، والإشعارات.',
      'ربطت الشاشات بالسيرفر، فالموظف بيضيف ويعدّل ويمسح بيانات حقيقية.',
      'بنيت الجداول وقوايم الإجراءات مرة واحدة واستخدمتها في كل مكان، فكل الصفحات بتشتغل بنفس الطريقة.',
    ],
    practices: ['كود متقسم لأجزاء', 'أجزاء بتتستخدم أكتر من مرة', 'شغل جماعي على Git'],
  },
};

export const ARABIC_WORK_ROLES: readonly WorkRole[] = WORK_ROLES.map((role) => ({
  ...role,
  ...ARABIC_ROLE_TEXTS[role.id],
  projects: role.projects.map(({ id }) => ({ id, name: ARABIC_PROJECT_TEXTS[id].title })),
}));

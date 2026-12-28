import { ARABIC_PROJECT_TEXTS } from '../projects/projects.ar';
import { WORK_ROLES, type WorkRole } from './work-role';

type WorkRoleText = Pick<
  WorkRole,
  'title' | 'period' | 'field' | 'location' | 'summary' | 'environment' | 'contributions' | 'responsibilities' | 'practices'
>;

const ARABIC_ROLE_TEXTS: Readonly<Record<string, WorkRoleText>> = {
  'md-soft-software-engineer': {
    title: 'مهندس برمجيات',
    period: 'من يوليو إلى ديسمبر 2026',
    field: 'تطوير البرمجيات',
    location: 'مصر',
    summary:
      'بنيت أربعة منتجات خلال فترة تدريب في الشركة: لوحة تحكم قمة ظفار، ومتجر Zubair، وتطبيق المهام Tasky، وصفحة هبوط لتطبيق فنادق. امتد العمل من الربط بالـ API حتى إنهاء الشاشة، وتغيير البنية حين تغيرت المتطلبات.',
    environment: 'عمل جماعي عبر Git على كود مقسم إلى وحدات، بوحدات مشتركة وAngular Material.',
    contributions: [
      'أنشأت طبقة بيانات واحدة، GenericCrudService وApiDataService، تشترك فيها كل الأقسام.',
      'أنهيت مشكلة الشاشات التي لا تتحدث بعد التغيير، بمصدر واحد لبيانات الطلبات باستخدام BehaviorSubject.',
      'نقلت الطلبات من نافذة منبثقة إلى صفحة خاصة بها حين تغيرت المتطلبات.',
    ],
    responsibilities: [
      'بنيت أقسام لوحات التحكم والطلاب والمعلمين والمواد والحجوزات والطلبات والمنتجات والإشعارات.',
      'ربطت البيانات عبر REST باستخدام HttpClient وخدمات CRUD قابلة لإعادة الاستخدام.',
      'صنعت جداول ومكونات إجراءات قابلة لإعادة الاستخدام بـ Angular Material وCDK Overlay.',
    ],
    practices: ['بنية مقسمة إلى وحدات', 'مكونات قابلة لإعادة الاستخدام', 'العمل الجماعي عبر Git'],
  },
};

export const ARABIC_WORK_ROLES: readonly WorkRole[] = WORK_ROLES.map((role) => ({
  ...role,
  ...ARABIC_ROLE_TEXTS[role.id],
  projects: role.projects.map(({ id }) => ({ id, name: ARABIC_PROJECT_TEXTS[id].title })),
}));

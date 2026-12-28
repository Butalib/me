import type { Project, ProjectId } from './project';
import { PROJECTS } from './projects';

interface ProjectText {
  title: string;
  category: string;
  summary: string;
  cover: string;
}

const MADE_FOR: Readonly<Record<string, string>> = { 'Freelance work': 'شغل فريلانس', 'MD Soft': 'MD Soft' };

export const ARABIC_PROJECT_TEXTS: Readonly<Record<ProjectId, ProjectText>> = {
  'pharmacy-pos': {
    title: 'Pharmacy POS',
    category: 'سيستم إدارة صيدلية',
    summary: 'الصيدلية بتكمّل بيع حتى لو النت فصل، وصاحبها شايف المخزون والصلاحية والمرتجعات والموردين والربح من مكان واحد.',
    cover: 'شاشة البيع في الصيدلية: قايمة الأدوية بأرصدتها، وفاتورة فيها صنفان.',
  },
  'qimmat-dhofar': {
    title: 'قمة ظفار',
    category: 'إدارة متجر تعليمي',
    summary: 'لوحة واحدة لمتجر تعليمي، الفريق بيتابع منها الطلبات والحجوزات والمنتجات والطلاب والمعلمين، وبيشوف ربح كل منتج.',
    cover: 'لوحة التحكم وفيها رسم بياني للحجوزات وأهم الإجماليات.',
  },
  zubair: {
    title: 'Zubair',
    category: 'متجر طبي إلكتروني',
    summary: 'متجر عربي لمنتجات العناية: العميل بيوصل للمنتج بالتصنيف أو الماركة، ويحجز استشارة، ولو خرج ورجع يلاقي السلة زي ما سابها.',
    cover: 'الصفحة الرئيسية لمتجر Zubair، وفيها بانرات العروض وزر لبدء التسوق.',
  },
  cinemaverse: {
    title: 'Cinemaverse',
    category: 'حجز سينما',
    summary: 'سيستم واحد للسينما: الزائر بيشوف الأفلام المعروضة، والفريق بيدير الأفلام والمواعيد والحجوزات والمدفوعات والتذاكر.',
    cover: 'صفحة رئيسية غامقة فيها فيلم مميز ووصفه وزر لحجز التذاكر.',
  },
  learnova: {
    title: 'Learnova',
    category: 'منصة تعليمية',
    summary: 'كل أكاديمية ليها عنوانها وكورساتها وباقاتها على منصة واحدة، من غير ما نبني موقع جديد لكل واحدة.',
    cover: 'الصفحة الرئيسية لأكاديمية معلم فيزياء، وصورة المعلم جنب اسمه.',
  },
  'dr-makram': {
    title: 'عيادة د. مكرم',
    category: 'موقع عيادة',
    summary: 'المريض في عيادة عظام بيوصل للتخصص اللي محتاجه، ويقرا عن حالته، ويحجز على واتساب.',
    cover: 'الصفحة الرئيسية للعيادة، وفيها صورة الدكتور وزر الحجز وسنوات الخبرة.',
  },
  hotel: {
    title: 'فنادق',
    category: 'صفحة تعريفية لمنتج',
    summary: 'صاحب الفندق بيفهم التطبيق من صفحة واحدة: مميزاته، وجولة في شاشاته، وأسعاره، قبل ما يجرّبه.',
    cover: 'صفحة تعريفية فيها صورة استقبال فندق وزر لتجربة مجانية.',
  },
  'gelokit-admin': {
    title: 'Gelokit Admin',
    category: 'لوحة تحكم',
    summary: 'فريق المراجعة بيشوف الوصفات اللي مستنية، ويقبل أو يرفض كل واحدة من نفس المكان. بالعربي والإنجليزي.',
    cover: 'لوحة التحكم وفيها إجمالي الوصفات حسب الحالة وجدول بآخر المشاركات.',
  },
  nusq: {
    title: 'Nusq',
    category: 'أداة نصوص',
    summary: 'النص اللي فيه عربي وإنجليزي مع بعض بيبقى سهل القراية، والكود واللينكات في مكانهم، ومفيش حاجة بتخرج من المتصفح.',
    cover: 'نص عربي وإنجليزي مختلط في جانب، ونتيجته منسقة مع جدول في الجانب الآخر.',
  },
  tasky: {
    title: 'Tasky',
    category: 'إدارة مهام',
    summary: 'كل مهامك في قايمة واحدة: دوّر فيها، وفلترها بالحالة، وشوف إيه اللي لسه ما خلصش.',
    cover: 'قايمة المهام وفيها بحث وفلتر بالحالة، وأزرار تخلّص بيها كل مهمة أو تعدّلها أو تمسحها.',
  },
};

export const ARABIC_PROJECTS: readonly Project[] = PROJECTS.map((project) => {
  const { title, category, summary, cover } = ARABIC_PROJECT_TEXTS[project.id];
  return {
    ...project,
    title,
    category,
    summary,
    cover: { ...project.cover, description: cover },
    madeFor: project.madeFor && MADE_FOR[project.madeFor],
  };
});

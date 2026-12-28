import type { Project, ProjectId } from './project';
import { PROJECTS } from './projects';

interface ProjectText {
  title: string;
  category: string;
  summary: string;
  cover: string;
}

const MADE_FOR: Readonly<Record<string, string>> = { 'Freelance work': 'عمل حر', 'MD Soft': 'MD Soft' };

export const ARABIC_PROJECT_TEXTS: Readonly<Record<ProjectId, ProjectText>> = {
  'pharmacy-pos': {
    title: 'Pharmacy POS',
    category: 'نظام تشغيل',
    summary: 'نقطة بيع تدير صيدلية كاملة بدون إنترنت: المبيعات، والمخزون بالتشغيلات وتواريخ الصلاحية، والمرتجعات، والموردون، والتقارير.',
    cover: 'شاشة البيع في الصيدلية: قائمة الأدوية بأرصدتها، وفاتورة فيها صنفان.',
  },
  'qimmat-dhofar': {
    title: 'قمة ظفار',
    category: 'إدارة تعليمية',
    summary: 'لوحة تحكم لمتجر تعليمي: الطلبات، والحجوزات، والمنتجات، والطلاب، والمعلمون.',
    cover: 'لوحة التحكم وفيها رسم بياني للحجوزات وأهم الإجماليات.',
  },
  zubair: {
    title: 'Zubair',
    category: 'متجر طبي إلكتروني',
    summary: 'متجر عربي لمنتجات العناية: كتالوج، وعلامات تجارية، وصفحات منتجات، واستشارات، وسلة من خمس خطوات تبقى بعد تحديث الصفحة.',
    cover: 'الصفحة الرئيسية لمتجر Zubair، وفيها لافتات العروض وزر لبدء التسوق.',
  },
  cinemaverse: {
    title: 'Cinemaverse',
    category: 'حجز سينما',
    summary: 'نظام سينما بجانبين: الزائر يرى الأفلام المعروضة، وفريق العمل يدير الأفلام والمواعيد والحجوزات والمدفوعات والتذاكر.',
    cover: 'صفحة رئيسية داكنة فيها فيلم مميز ووصفه وزر لحجز التذاكر.',
  },
  learnova: {
    title: 'Learnova',
    category: 'منصة تعليمية',
    summary: 'الموقع العام لمنصة تعليمية، لكل أكاديمية فيها عنوانها ودوراتها وباقاتها، من تطبيق واحد.',
    cover: 'الصفحة الرئيسية لأكاديمية معلم فيزياء، وصورة المعلم بجوار اسمه.',
  },
  'dr-makram': {
    title: 'عيادة د. مكرم',
    category: 'موقع عيادة',
    summary: 'موقع عربي لعيادة عظام، فيه التخصصات والمقالات الطبية والحجز عبر واتساب.',
    cover: 'الصفحة الرئيسية للعيادة، وفيها صورة الطبيب وزر الحجز وسنوات الخبرة.',
  },
  hotel: {
    title: 'فنادق',
    category: 'صفحة هبوط لمنتج',
    summary: 'صفحة هبوط عربية لتطبيق إدارة فنادق: مزاياه، وجولة في شاشاته، وأسعار الاشتراكات.',
    cover: 'صفحة هبوط فيها صورة استقبال فندق وزر لتجربة مجانية.',
  },
  'gelokit-admin': {
    title: 'Gelokit Admin',
    category: 'لوحة تحكم',
    summary: 'لوحة لمراجعة الوصفات: صفِّ المشاركات، وافتح واحدة، ثم اقبلها أو ارفضها. بالإنجليزية والعربية.',
    cover: 'لوحة التحكم وفيها إجمالي الوصفات حسب الحالة وجدول بآخر المشاركات.',
  },
  nusq: {
    title: 'Nusq',
    category: 'أداة نصوص',
    summary: 'أداة في المتصفح تضبط النص الذي يخلط العربية بالإنجليزية، وتُبقي الكود والروابط مقروءة، وتعرض Markdown.',
    cover: 'نص عربي وإنجليزي مختلط في جانب، ونتيجته منسقة مع جدول في الجانب الآخر.',
  },
  tasky: {
    title: 'Tasky',
    category: 'إدارة مهام',
    summary: 'قائمة مهام فيها تسجيل دخول وبحث وتصفية بالحالة، مع إضافة المهام وتعديلها وحذفها.',
    cover: 'قائمة المهام وفيها بحث وتصفية بالحالة، وأزرار لإنهاء كل مهمة أو تعديلها أو حذفها.',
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

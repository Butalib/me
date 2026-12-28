import type { Translation } from '../shared/language';
import type { aboutEnglish } from './copy';

export const aboutArabic: Translation<typeof aboutEnglish> = {
  heading: 'أبني أنظمة Full\u00a0Stack يسهل فهمها.',
  lead: 'أنا مطور Full Stack أحوّل المتطلبات إلى منتجات تعمل: واجهات Angular، وواجهات برمجية بـ NestJS وExpress، وقواعد بيانات SQL وMongoDB.',
  portrait: 'أحمد كمال مبتسمًا في ملتقى توظيف ITIDA، أمام مبنى كريتيفا.',
  storyHeading: 'اتجاهي المهني',
  story: [
    'أعمل على التطبيق كله، لأن التجربة لا تتوقف على الشاشات وحدها: واجهات برمجية يُعتمد عليها، وحالة يمكن توقعها، وأجزاء لكل منها مسؤولية واضحة.',
    'عملت على منتجات في التعليم والصحة والتجارة والتشغيل. في نظام الصيدلية بنيت كل جزء بنفسي: الشاشات، وواجهة NestJS البرمجية، ومعاملات MongoDB، وتطبيق سطح المكتب الذي يشغّلها كلها بدون إنترنت.',
    'أواصل التعلم بالبناء العملي ودراسة الأنماط، وبالرجوع إلى قرارات قديمة بخبرة أكبر في المنتج والهندسة.',
  ],
  principlesHeading: 'طريقة تفكيري في العمل',
  principles: [
    {
      icon: 'target',
      title: 'أفهم قبل أن أبني',
      description: 'أفهم المشكلة الحقيقية وحدودها قبل اختيار الحل.',
    },
    {
      icon: 'module',
      title: 'مسؤوليات واضحة',
      description: 'لكل وحدة ومكوّن مسؤولية واحدة محددة.',
    },
    {
      icon: 'sparkle',
      title: 'سهولة الصيانة مهمة',
      description: 'أفضّل حلًا يسهل فهمه واختباره وصيانته على تعقيد لا داعي له.',
    },
    {
      icon: 'scale',
      title: 'موازنة مدروسة',
      description: 'أراعي الأداء وقابلية التوسع والتعقيد وتكلفة التطوير في كل قرار تقني.',
    },
  ],
  interestsHeading: 'اهتماماتي المهنية',
  interestsLead: 'مجالات في هندسة البرمجيات أواصل دراستها وتطبيقها وتحسينها في عملي.',
  interests: [
    { icon: 'component', name: 'بنية تطبيقات Angular' },
    { icon: 'cycle', name: 'إدارة الحالة' },
    { icon: 'plug', name: 'الربط مع REST APIs' },
    { icon: 'server', name: 'العرض من الخادم (SSR)' },
    { icon: 'grid', name: 'أنظمة واجهات قابلة لإعادة الاستخدام' },
    { icon: 'idea', name: 'هندسة تركز على المنتج' },
  ],
  educationHeading: 'التعليم',
  education: {
    title: 'علوم الحاسب، MET Academy',
    status: 'قيد الدراسة',
    description: 'من مشاريع الدراسة نظام لإدارة حضانة أطفال بـ C# WinForms وSQL.',
  },
  languagesHeading: 'اللغات',
  languages: [
    { name: 'العربية', level: 'اللغة الأم' },
    { name: 'الإنجليزية', level: 'مستوى يكفي للعمل' },
  ],
  offDutyHeading: 'بعيدًا عن لوحة المفاتيح، حياتي بجوار الماء.',
  offDuty: [
    {
      icon: 'swim',
      title: 'سبّاح',
      description: 'في حمام السباحة يهدأ رأسي. لا نوافذ مفتوحة ولا إشعارات، فقط الطول التالي.',
    },
    {
      icon: 'lifebuoy',
      title: 'منقذ',
      description: 'راقب المسبح كله، ابقَ هادئًا، وتحرّك مبكرًا. اتضح أن هذا ينفع يوم الإطلاق أيضًا.',
    },
    {
      icon: 'dumbbell',
      title: 'من رواد الجيم',
      description: 'لا أحد يصبح قويًا في تمرين واحد. جولة أخرى، وcommit آخر، والفكرة واحدة.',
    },
  ],
  nextAction: 'شاهد خبرتي',
};

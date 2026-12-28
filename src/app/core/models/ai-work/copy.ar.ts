import type { Translation } from '../shared/language';
import type { aiToolsEnglish, aiWorkEnglish, factRuleEnglish, skillFilesEnglish, workOrderEnglish } from './copy';

export const aiWorkArabic: Translation<typeof aiWorkEnglish> = {
  heading: 'الـ AI بيشتغل بقواعدي، والقرار قراري.',
  lead: 'بتاخد سرعة الـ AI، ومعاها شخص مسؤول عن كل قرار. بيشتغل جوه قواعد أنا كاتبها: مسموح له يفترض إيه، ويقف إمتى، والشغل يتحسب خلصان إمتى.',
  backAction: 'كل المهارات',
  nextAction: 'شوف المشاريع',
};

export const aiToolsArabic: Translation<typeof aiToolsEnglish> = {
  heading: 'فريقك شغال بأنهي أداة AI؟ غالبًا اشتغلت عليها.',
  lead: 'اشتغلت على المساعدين والمحررات دي، فبدخل على شغل فريقك من غير ما تستناني أتعلم الأداة. وقواعدي هي هي في أي أداة فيهم.',
};

export const workOrderArabic: Translation<typeof workOrderEnglish> = {
  heading: 'أي حاجة جديدة بتتبني إزاي',
  lead: 'المهمة الكبيرة بتمشي بالترتيب ده، خطوة صغيرة كل مرة.',
  assistantLabel: 'المساعد',
  ownerLabel: 'أنا',
  steps: [
    {
      icon: 'checklist',
      title: 'الخطة',
      assistant: 'بيقسّم المهمة لخطوات صغيرة نقدر نراجع كل واحدة فيهم، وبيكتب القرارات اللي لسه ما اتحسمتش.',
      owner: 'بعدّل الخطة وبوافق عليها قبل ما يتكتب أي كود.',
    },
    {
      icon: 'book',
      title: 'حقائق المشروع',
      assistant: 'بيقرا المشروع ويسجّل أدواته وتقسيمه وأسلوبه، ومع كل معلومة الملف اللي جت منه.',
      owner: 'بجاوب على اللي مش مكتوب في الملفات.',
    },
    {
      icon: 'branch',
      title: 'القرارات',
      assistant: 'بيعرض عليّ اختيارين أو تلاتة، وكل اختيار بيكسّب إيه وبيكلّف إيه.',
      owner: 'أنا اللي بختار، والاختيار بيتكتب ومعاه سببه.',
    },
    {
      icon: 'code',
      title: 'الكود',
      assistant: 'بيمشي على أسلوب المشروع، وبيعمل أصغر تعديل يحقق المطلوب.',
      owner: 'الشغل بيقف بعد كل خطوة لحد ما أقول كمّل.',
    },
    {
      icon: 'shield',
      title: 'الفحص',
      assistant: 'بيشغّل البيلد والاختبارات، ويقول إيه اللي اتراجع وإيه اللي لأ.',
      owner: 'بقرا التقرير وبقرر الخطوة اللي بعدها.',
    },
  ],
};

export const factRuleArabic: Translation<typeof factRuleEnglish> = {
  heading: 'أول قاعدة: مفيش تخمين',
  lead: 'أي معلومة المساعد بيبني عليها لازم تكون واحدة من تلاتة.',
  states: [
    { icon: 'projects', name: 'موجود', meaning: 'قراها في المشروع، وبيقول في أنهي ملف.' },
    { icon: 'speech', name: 'أنا قلته', meaning: 'معلومة قلتها له في الكلام بيننا.' },
    { icon: 'flag', name: 'ناقص', meaning: 'لا دي ولا دي، فبيوقف الجزء ده ويسألني.' },
  ],
  questionHeading: 'كل سؤال بيجيلي بنفس الشكل',
  question: [
    { label: 'الناقص', value: 'إيه اللي مش معروف' },
    { label: 'محتاجينه عشان', value: 'إيه اللي واقف عليه' },
    { label: 'الاختيارات', value: 'أ، أو ب، أو «قول لي إنت»' },
  ],
};

export const skillFilesArabic: Translation<typeof skillFilesEnglish> = {
  heading: 'ملفات الـ Skills',
  lead: 'كل ملف بيغطي نوع واحد من الشغل، والمساعد بيقرا منهم اللي المهمة محتاجاه. ملفات الكود ماشية على كتاب Clean Code لروبرت مارتن. بستخدمهم في Pharmacy POS وZubair وGelokit والموقع ده. افتح أي ملف واقراه هنا، وهو مكتوب بالإنجليزي.',
  rulesAction: 'اقرا القواعد الأساسية',
  sourceAction: 'افتحه على GitHub',
  error: 'الملف ما حمّلش. اقفله وافتحه تاني.',
  groups: {
    process: 'الشغل بيمشي إزاي',
    code: 'الكود بيتكتب إزاي',
  },
  files: {
    plan: { name: 'الخطة', purpose: 'بيحوّل المهمة الكبيرة لخطوات نقدر نكمّلها في أي وقت.' },
    'project-context': { name: 'سياق المشروع', purpose: 'بيجمع معلومات المشروع في ملف واحد، بمصادرها.' },
    state: { name: 'الحالة', purpose: 'بيحدد كل معلومة في الشاشة مين مسؤول عنها قبل الكود.' },
    architecture: { name: 'البنية', purpose: 'بيحدد مكان كل كود، ومين يعتمد على مين.' },
    ui: { name: 'الواجهة', purpose: 'بيغطي HTML والألوان والمقاسات وشكل التحميل والعرض من اليمين للشمال.' },
    implementation: { name: 'التنفيذ', purpose: 'بيخلي التعديلات صغيرة وبأسلوب المشروع.' },
    verify: { name: 'التحقق', purpose: 'كلمة «تم» ما تتقالش غير على حاجة اتشغّلت أو اتقرت فعلًا.' },
    'clean-code-naming': { name: 'التسمية', purpose: 'أسماء بتقول الحاجة دي إيه أو بتعمل إيه.' },
    'clean-code-functions': { name: 'الدوال', purpose: 'دوال صغيرة، كل واحدة بتعمل حاجة واحدة.' },
    'clean-code-classes': { name: 'الأصناف', purpose: 'مسؤولية واحدة، وسبب واحد للتغيير.' },
    'clean-code-objects-and-data-structures': {
      name: 'الكائنات والبيانات',
      purpose: 'الكائنات بتخبّي بياناتها، وهياكل البيانات بتفضل بسيطة.',
    },
    'clean-code-error-handling': { name: 'معالجة الأخطاء', purpose: 'رسايل خطأ بتقول إيه اللي وقف وليه.' },
    'clean-code-comments': { name: 'التعليقات', purpose: 'الكود الواضح الأول، والتعليق للي الكود ما يقدرش يقوله.' },
  },
};

import type { Translation } from '../shared/language';
import type { contactEnglish, messageFormEnglish } from './copy';

export const contactArabic: Translation<typeof contactEnglish> = {
  heading: 'قول لي شغلك محتاج إيه.',
  lead: 'احكي لي المشكلة، وأنا أقول لك هحلها إزاي. متاح للمشاريع الفريلانس ولوظائف Full\u00a0Stack.',
  portrait: 'أحمد بابتسامة خفيفة، ولابس قميص أبيض مطرّز',
  email: 'الإيميل',
  phone: 'التليفون',
  github: 'GitHub',
  linkedIn: 'LinkedIn',
  cv: 'الـ CV',
  cvAction: 'حمّل PDF بالإنجليزي',
  location: 'المكان',
  place: 'ميت غمر، المنصورة، مصر',
};

export const messageFormArabic: Translation<typeof messageFormEnglish> = {
  heading: 'ابعت لي على واتساب',
  lead: 'سطرين عن شغلك كفاية نبدأ بيهم. واتساب هيفتح ورسالتك مكتوبة، وإنت بس تدوس إرسال.',
  name: 'اسمك',
  nameError: 'اكتب اسمك عشان أعرف بكلّم مين.',
  message: 'محتاج إيه؟',
  messageHint: 'مثلًا: سيستم لمحلي يتابع المبيعات والمخزون.',
  messageError: 'اكتب سطر عن اللي محتاجه.',
  action: 'افتح واتساب',
  compose: (name, message) => `أهلًا أحمد، أنا ${name}.\n\n${message}`,
};

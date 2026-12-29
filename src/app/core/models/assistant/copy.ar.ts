import type { Translation } from '../shared/language';
import type { assistantEnglish } from './copy';

export const assistantArabic: Translation<typeof assistantEnglish> = {
  openAction: 'اسأل مساعد الـ AI عن أحمد',
  heading: 'مستعجل؟ اسأل هنا',
  lead: 'عرّفني طلبك، أو اسأل عن أحمد وشغله ومشاريعه ويقدر يساعدك إزاي. الـ AI يرد عليك في ثواني.',
  startersLabel: 'أسئلة تبدأ بيها',
  starters: ['أحمد يقدر يعمل إيه لشغلي؟', 'ساعد أنواع بزنس مختلفة إزاي؟', 'نبدأ الشغل مع بعض إزاي؟'],
  conversationLabel: 'المحادثة',
  questionLabel: 'اكتب سؤالك',
  askAction: 'ابعت السؤال',
  pending: 'بيكتب الرد…',
  failed: 'الرد ما وصلش. استنى دقيقة وجرّب تاني.',
  retryAction: 'جرّب تاني',
  resting: 'المساعد خلّص ردود النهارده. كلّم أحمد على واتساب وهو يرد عليك بنفسه.',
  note: 'الـ AI ممكن يغلط، وبلاش بيانات خاصة.',
  whatsAppAction: 'اسأل أحمد على واتساب',
  greeting: 'أهلًا أحمد، عندي سؤال.',
  close: 'اقفل',
};

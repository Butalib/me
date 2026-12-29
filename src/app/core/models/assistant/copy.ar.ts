import type { Translation } from '../shared/language';
import type { assistantEnglish } from './copy';

export const assistantArabic: Translation<typeof assistantEnglish> = {
  openAction: 'اسأل عن شغلي',
  lead: 'عايز تعرف إيه؟ اسأل عن مشاريعي، أو بشتغل إزاي، أو أقدر أعمل لك إيه.',
  startersLabel: 'أسئلة تبدأ بيها',
  starters: ['أحمد يقدر يعمل إيه لشغلي؟', 'عمل إيه للصيدلية؟', 'نبدأ الشغل مع بعض إزاي؟'],
  conversationLabel: 'المحادثة',
  questionLabel: 'سؤالك',
  askAction: 'اسأل',
  pending: 'بيكتب الرد…',
  failed: 'الرد ما وصلش. استنى دقيقة وجرّب تاني.',
  retryAction: 'جرّب تاني',
  resting: 'المساعد خلّص ردود النهارده. اسألني على واتساب وأنا أرد عليك بنفسي.',
  note: 'اللي بيرد AI من كلام الموقع، وممكن يغلط. لو الموضوع مهم اسألني أنا.',
  whatsAppAction: 'اسألني على واتساب',
  greeting: 'أهلًا أحمد، عندي سؤال.',
  close: 'اقفل',
};

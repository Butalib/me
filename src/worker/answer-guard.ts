import { profile } from '../app/core/models/profile/profile';
import { describeSite } from './knowledge';

const LINK =
  /(?:https?:\/\/|www\.)\S+|[\w.+-]+@[\w-]+\.[\w.-]+|\b[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b(?:\/\S*)?/g;
/** Names such as Node.js look like an address. */
const CODE_NAME = /^\w+\.(?:js|ts|py)$/;
const LONG_NUMBER = /\+?\d[\d\s().-]{7,}\d/g;
const PHONE_NUMBER = /\+?\d[\d\s().-]{7,}\d\+?/g;
const PHONE_DIGITS = 9;
const PRICE =
  /[$£€]\s*\d|\d[\d.,]*\s*(?:[$£€]|usd|egp|sar|aed|l\.?e\b|dollars?|pounds?|جنيه|جنية|دولار|ريال|درهم)/i;
const ARABIC_DIGIT = /[٠-٩]/g;

const SITE = describeSite().toLowerCase();
const PHONE = readDigits(profile.phone);

/**
 * The model can be talked into anything, so the answer is checked too. It may not
 * hold a link, a phone number or a price that is not on the site, nor its own rules.
 */
export function isSafeAnswer(answer: string, rules: string): boolean {
  const text = answer.replace(ARABIC_DIGIT, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
  return (
    !PRICE.test(text) &&
    findAll(text, LINK).every(isLinkOfSite) &&
    findAll(text, LONG_NUMBER).every(isNumberOfSite) &&
    !repeatsRules(text, rules)
  );
}

/** Written one way and from left to right, or the plus moves to the end of an Arabic sentence. */
export function writePhone(answer: string): string {
  return answer.replace(PHONE_NUMBER, (number) =>
    isPhoneOfSite(number) ? `\u2066${profile.phoneLabel}\u2069` : number,
  );
}

function isPhoneOfSite(number: string): boolean {
  const digits = readDigits(number);
  return digits.length >= PHONE_DIGITS && PHONE.includes(digits);
}

function findAll(text: string, pattern: RegExp): string[] {
  return text.match(pattern) ?? [];
}

function isLinkOfSite(link: string): boolean {
  const address = link.toLowerCase().replace(/[^\p{L}\p{N}]+$/u, '');
  return CODE_NAME.test(address) || SITE.includes(address);
}

function isNumberOfSite(number: string): boolean {
  const digits = readDigits(number);
  return digits.length < PHONE_DIGITS || PHONE.includes(digits);
}

function readDigits(text: string): string {
  return text.replace(/\D/g, '');
}

function repeatsRules(text: string, rules: string): boolean {
  const spoken = text.toLowerCase();
  return rules
    .toLowerCase()
    .split(/[\n.]/)
    .map((rule) => rule.replace(/^[-\s]+/, '').trim())
    .some((rule) => rule.length > 30 && spoken.includes(rule));
}

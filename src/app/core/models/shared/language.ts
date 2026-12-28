export type Language = 'en' | 'ar';

export type Localized<Text> = Readonly<Record<Language, Text>>;

/** The same shape with other words. Icons stay as they are. */
export type Translation<Source> = Source extends string
  ? string
  : Source extends (...values: never[]) => unknown
    ? Source
    : { readonly [Key in keyof Source]: Key extends 'icon' ? Source[Key] : Translation<Source[Key]> };

interface LanguageSettings {
  direction: 'ltr' | 'rtl';
  /** The form that shared links use. */
  locale: string;
  /** What every address in this language starts with. */
  prefix: string;
}

export const LANGUAGES: Localized<LanguageSettings> = {
  en: { direction: 'ltr', locale: 'en_US', prefix: '' },
  ar: { direction: 'rtl', locale: 'ar_EG', prefix: '/ar' },
};

const ARABIC_START = /^\/ar(?=\/|$)/;

export function readLanguage(path: string): Language {
  return ARABIC_START.test(path) ? 'ar' : 'en';
}

/** The address of a page without its language: `/ar/about` gives `/about`. */
export function readPagePath(path: string): string {
  return path.replace(ARABIC_START, '') || '/';
}

export function buildPath(pagePath: string, language: Language): string {
  const { prefix } = LANGUAGES[language];
  return prefix && pagePath === '/' ? prefix : prefix + pagePath;
}

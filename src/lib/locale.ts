export type AppLanguage = 'en' | 'ru' | 'zh' | 'ja' | 'es';
export type LanguagePreference = 'system' | AppLanguage;

const LANGUAGE_BY_LOCALE_PREFIX: Readonly<Record<string, AppLanguage>> = {
  en: 'en',
  es: 'es',
  ja: 'ja',
  ru: 'ru',
  zh: 'zh',
};

const LOCALE_BY_LANGUAGE: Readonly<Record<AppLanguage, string>> = {
  en: 'en-US',
  es: 'es-ES',
  ja: 'ja-JP',
  ru: 'ru-RU',
  zh: 'zh-CN',
};

const NATIVE_NAME_BY_LANGUAGE: Readonly<Record<AppLanguage, string>> = {
  en: 'English',
  es: 'Español',
  ja: '日本語',
  ru: 'Русский',
  zh: '简体中文',
};

const SUPPORTED_PREFERENCES: readonly LanguagePreference[] = [
  'system',
  'en',
  'ru',
  'zh',
  'ja',
  'es',
];

export function normalizeLanguagePreference(value: string | null): LanguagePreference {
  return value !== null && (SUPPORTED_PREFERENCES as readonly string[]).includes(value)
    ? value as LanguagePreference
    : 'system';
}

export function resolveLanguagePreference(
  preference: LanguagePreference,
  systemLocale: string,
): AppLanguage {
  if (preference !== 'system') return preference;

  const prefix = systemLocale.trim().toLowerCase().split(/[-_]/, 1)[0];
  return LANGUAGE_BY_LOCALE_PREFIX[prefix] ?? 'en';
}

export function localeForLanguage(language: AppLanguage): string {
  return LOCALE_BY_LANGUAGE[language];
}

export function languageNativeName(language: AppLanguage): string {
  return NATIVE_NAME_BY_LANGUAGE[language];
}

export function languagePreferenceLabel(
  preference: LanguagePreference,
  effectiveLanguage: AppLanguage,
  followSystemLabel: string,
): string {
  if (preference !== 'system') return languageNativeName(preference);

  const open = effectiveLanguage === 'zh' ? '（' : ' (';
  const close = effectiveLanguage === 'zh' ? '）' : ')';
  return `${followSystemLabel}${open}${languageNativeName(effectiveLanguage)}${close}`;
}

export function formatLocalizedDate(
  value: Date | number | string,
  language: AppLanguage,
  timeZone?: string,
): string {
  return new Intl.DateTimeFormat(localeForLanguage(language), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone,
  }).format(new Date(value));
}

export function formatLocalizedTime(
  value: Date | number | string,
  language: AppLanguage,
  timeZone?: string,
): string {
  return new Intl.DateTimeFormat(localeForLanguage(language), {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: language === 'en' ? 'h12' : 'h23',
    timeZone,
  }).format(new Date(value));
}

export const locales = ['en', 'fr', 'de', 'es', 'it', 'nl'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

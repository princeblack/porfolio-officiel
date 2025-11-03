export const locales = ["en", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export async function getDictionary(locale: Locale) {
  switch (locale) {
    case "de":
      return (await import("@/content/dictionaries/de")).dictionary;
    case "en":
    default:
      return (await import("@/content/dictionaries/en")).dictionary;
  }
}

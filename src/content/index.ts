import en from "./en";
import pt from "./pt";
import type { Content, Locale } from "./types";

export const locales: Locale[] = ["en", "pt"];
export const defaultLocale: Locale = "en";

const content: Record<Locale, Content> = { en, pt };

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

export function getContent(locale: Locale): Content {
  return content[locale];
}

export { site } from "./site";
export type { Content, Locale } from "./types";

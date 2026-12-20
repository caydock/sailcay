/**
 * Frontend i18n foundation (English-only by default).
 *
 * All shared UI components read copy through `t()` / `getLocale()` so adding
 * another language later is a matter of registering a dictionary and routing,
 * not rewriting components. Data-level localization (products, blog, pages)
 * can be added with translation tables keyed by `locale`.
 */
import { en } from "./en";

export const locales = [
  { code: "en", label: "English", htmlLang: "en", ogLocale: "en_US" },
] as const;

export type Locale = (typeof locales)[number]["code"];

export const defaultLocale: Locale = "en";
export const supportedLocales: Locale[] = locales.map((l) => l.code);

const messages: Record<Locale, Record<string, unknown>> = { en };

type Vars = Record<string, string | number>;

function lookup(dict: Record<string, unknown>, key: string): string | undefined {
  const parts = key.split(".");
  let cur: unknown = dict;
  for (const part of parts) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return typeof cur === "string" ? cur : undefined;
}

function interpolate(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    vars[k] != null ? String(vars[k]) : `{${k}}`,
  );
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (supportedLocales as string[]).includes(value);
}

/** Resolve the active locale (future: URL prefix, cookie or Accept-Language). */
export function getLocale(_input?: { url?: URL; cookies?: unknown }): Locale {
  return defaultLocale;
}

export function t(key: string, vars?: Vars, locale: Locale = defaultLocale): string {
  const dict = (messages[locale] ?? messages[defaultLocale]) as Record<string, unknown>;
  const fallback = messages[defaultLocale] as Record<string, unknown>;
  return interpolate(lookup(dict, key) ?? lookup(fallback, key) ?? key, vars);
}

/** Locale metadata for `<html lang>` and Open Graph tags. */
export function getLocaleMeta(locale: Locale = defaultLocale) {
  return locales.find((l) => l.code === locale) ?? locales[0];
}

/**
 * Build a locale-aware site path. English (default) stays at the root; other
 * locales will be prefixed once `[locale]` routes are added.
 */
export function localizedPath(path: string, locale: Locale = defaultLocale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return `/${locale}${clean === "/" ? "" : clean}`;
}

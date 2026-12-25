import { defaultLocale, isLocale, type Locale } from "@/lib/config";
import { dictionaries, type Dictionary } from "@/messages";

export function getLocale(value: string | undefined): Locale {
  if (value && isLocale(value)) return value;
  return defaultLocale;
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function localizedPath(locale: Locale, path = "/") {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  if (normalised === "/") return `/${locale}`;
  return `/${locale}${normalised}`;
}

export function switchLocalePath(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }
  return `/${nextLocale}${pathname === "/" ? "" : pathname}`;
}

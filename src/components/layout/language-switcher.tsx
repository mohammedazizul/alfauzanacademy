"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/config";
import { switchLocalePath } from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const next = locale === "bn" ? "en" : "bn";

  return (
    <Link
      href={switchLocalePath(pathname, next)}
      className="rounded-full border border-navy/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-navy hover:border-teal hover:text-teal"
      hrefLang={next}
    >
      {locale === "bn" ? "EN" : "বাং"}
    </Link>
  );
}

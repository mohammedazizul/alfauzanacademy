import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/config";
import { localizedPath } from "@/lib/i18n";

export function Logo({
  locale,
  compact = false,
  tone = "dark",
}: {
  locale: Locale;
  compact?: boolean;
  tone?: "dark" | "light";
}) {
  return (
    <Link href={localizedPath(locale)} className="flex items-center gap-3" aria-label="Al-Fauzan Academy">
      <span className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-gold/40">
        <Image src="/brand/logo.jpg" alt="Al-Fauzan Academy logo" fill className="object-cover" sizes="48px" priority />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className={`block font-display text-lg ${tone === "light" ? "text-ivory" : "text-navy"}`}>Al-Fauzan</span>
          <span className={`block text-[11px] uppercase tracking-[0.22em] ${tone === "light" ? "text-gold" : "text-teal"}`}>
            Academy
          </span>
        </span>
      )}
    </Link>
  );
}

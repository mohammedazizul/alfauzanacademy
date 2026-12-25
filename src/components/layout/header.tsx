"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/config";
import { localizedPath } from "@/lib/i18n";
import type { Dictionary } from "@/messages";
import { cn } from "@/lib/utils";

const links = [
  ["home", "/"],
  ["about", "/about"],
  ["courses", "/courses"],
  ["teachers", "/teachers"],
  ["resources", "/resources"],
  ["contact", "/contact"],
] as const;

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/8 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo locale={locale} />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map(([key, href]) => (
            <Link key={key} href={localizedPath(locale, href)} className="text-sm font-medium text-navy/80 hover:text-teal">
              {dict.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} />
          <Link href={localizedPath(locale, "/trial")} className={cn(buttonVariants({ variant: "gold", size: "sm" }))}>
            {dict.nav.trial}
          </Link>
        </div>
        <button
          className="rounded-full p-2 text-navy lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-navy/8 bg-ivory px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {links.map(([key, href]) => (
              <Link
                key={key}
                href={localizedPath(locale, href)}
                className="py-1 text-base font-medium text-navy"
                onClick={() => setOpen(false)}
              >
                {dict.nav[key]}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3">
              <LanguageSwitcher locale={locale} />
              <Link
                href={localizedPath(locale, "/trial")}
                className={cn(buttonVariants({ variant: "gold", size: "sm" }))}
                onClick={() => setOpen(false)}
              >
                {dict.nav.trial}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

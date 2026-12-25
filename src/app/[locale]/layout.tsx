import type { ReactNode } from "react";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Trackers } from "@/components/consent/trackers";
import { LocaleHtmlLang } from "@/components/layout/locale-html-lang";
import { OrganisationJsonLd } from "@/components/seo/json-ld";
import { isLocale, locales, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

async function LocaleShell({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <LocaleHtmlLang locale={locale} />
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2">
        {dict.nav.skip}
      </a>
      <Suspense fallback={<div className="h-[73px] border-b border-navy/8 bg-ivory" />}>
        <Header locale={locale} dict={dict} />
      </Suspense>
      <main id="content" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} dict={dict} />
      <WhatsAppButton locale={locale} />
      <Trackers dict={dict} />
      <OrganisationJsonLd />
    </>
  );
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <LocaleShell params={params}>{children}</LocaleShell>
    </Suspense>
  );
}

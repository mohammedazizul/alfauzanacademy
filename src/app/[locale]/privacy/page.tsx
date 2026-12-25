import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.privacyTitle };
}

async function PrivacyContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 leading-7">
      <h1 className="font-display text-4xl">{dict.footer.privacy}</h1>
      <p className="mt-4">{dict.legal.privacyIntro}</p>
      <p className="mt-4">{dict.legal.privacyBody}</p>
      <p className="mt-4">{dict.legal.privacyContact}</p>
    </article>
  );
}

export default function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <PrivacyContent params={params} />
    </Suspense>
  );
}

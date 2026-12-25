import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.aboutTitle };
}

async function AboutContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-4xl md:text-5xl">{dict.about.title}</h1>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative h-80 overflow-hidden rounded-[2rem]">
          <Image src="/images/cover.jpg" alt="Al-Fauzan Academy" fill className="object-cover" />
        </div>
        <div>
          <p className="leading-7 text-navy/75">{dict.about.intro}</p>
          <h2 className="mt-6 font-display text-3xl text-teal">{dict.about.philosophyTitle}</h2>
          <p className="mt-2 leading-7 text-navy/75">{dict.about.philosophy}</p>
        </div>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
          <h2 className="font-display text-2xl">{dict.about.missionTitle}</h2>
          <p className="mt-3 leading-7 text-navy/70">{dict.about.mission}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
          <h2 className="font-display text-2xl">{dict.about.visionTitle}</h2>
          <p className="mt-3 leading-7 text-navy/70">{dict.about.vision}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-navy/50">{dict.about.pending}</p>
    </div>
  );
}

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <AboutContent params={params} />
    </Suspense>
  );
}

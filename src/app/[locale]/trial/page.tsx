import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TrialForm } from "@/components/booking/trial-form";
import { isLocale, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.trialTitle };
}

async function TrialContent({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ course?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const { course } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="font-display text-4xl">{dict.trial.title}</h1>
      <p className="mt-3 text-navy/70">{dict.trial.description}</p>
      <div className="mt-8">
        <TrialForm locale={locale} dict={dict} initialCourse={course} />
      </div>
    </div>
  );
}

export default function TrialPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ course?: string }>;
}) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <TrialContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

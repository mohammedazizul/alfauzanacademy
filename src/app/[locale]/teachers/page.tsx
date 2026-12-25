import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";
import { readStore } from "@/lib/store";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.teachersTitle };
}

async function TeachersContent({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const store = await readStore();
  const published = store.teachers.filter((teacher) => teacher.published && !teacher.placeholder);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-4xl md:text-5xl">{dict.teachers.title}</h1>
      <p className="mt-3 max-w-2xl text-navy/70">{dict.teachers.description}</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {(published.length ? published : store.teachers).map((teacher) => (
          <article key={teacher.id} className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
            <div className="flex h-40 items-center justify-center rounded-2xl bg-ivory text-sm text-navy/50">
              {teacher.placeholder ? dict.teachers.placeholderBadge : teacher.name}
            </div>
            {teacher.placeholder && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gold">{dict.teachers.placeholderBadge}</p>
            )}
            <h2 className="mt-1 font-display text-2xl">{teacher.placeholder ? dict.teachers.placeholderName : teacher.name}</h2>
            <p className="text-sm text-teal">{teacher.placeholder ? dict.teachers.placeholderRole : teacher.specialisation}</p>
            {!teacher.placeholder && <p className="mt-2 text-sm text-navy/60">{teacher.qualifications}</p>}
            <p className="mt-3 text-sm leading-6 text-navy/70">{teacher.placeholder ? dict.teachers.placeholderBio : teacher.bio}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

async function TeachersParams({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <TeachersContent locale={raw} />;
}

export default function TeachersPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <TeachersParams params={params} />
    </Suspense>
  );
}

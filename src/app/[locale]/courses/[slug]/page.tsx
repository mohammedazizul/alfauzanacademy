import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseJsonLd } from "@/components/seo/json-ld";
import { CourseViewTracker } from "@/components/seo/course-view-tracker";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, locales, type Locale } from "@/lib/config";
import { courses } from "@/lib/courses";
import { getPublicCourse } from "@/lib/public-content";
import { getDictionary, localizedPath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return locales.flatMap((locale) => courses.map((course) => ({ locale, slug: course.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const course = await getPublicCourse(slug);
  if (!isLocale(locale) || !course) return {};
  return {
    title: course.name[locale],
    description: course.short[locale],
  };
}

async function CourseDetailContent({ locale, slug }: { locale: Locale; slug: string }) {
  const course = await getPublicCourse(slug);
  if (!course) notFound();
  const dict = getDictionary(locale);

  return (
    <article className="mx-auto max-w-4xl px-4 py-16">
      <CourseJsonLd slug={course.slug} />
      <CourseViewTracker slug={course.slug} />
      <div className="relative h-72 overflow-hidden rounded-[2rem]">
        <Image src={course.image} alt={course.name[locale]} fill className="object-cover" priority />
      </div>
      <h1 className="mt-8 font-display text-4xl md:text-5xl">{course.name[locale]}</h1>
      <p className="mt-3 text-lg text-navy/70">{course.short[locale]}</p>
      <section className="mt-10">
        <h2 className="font-display text-2xl">{dict.courseDetail.overview}</h2>
        <p className="mt-2 leading-7 text-navy/75">{course.overview[locale]}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl">{dict.courseDetail.objectives}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-navy/75">
          {course.objectives[locale].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl">{dict.courseDetail.audience}</h2>
        <p className="mt-2 text-navy/75">{course.audience[locale]}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl">{dict.courseDetail.curriculum}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-navy/75">
          {course.curriculum[locale].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-navy/8">
          <h2 className="font-semibold">{dict.courseDetail.requirements}</h2>
          <p className="mt-2 text-sm text-navy/70">{course.requirements[locale]}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-navy/8">
          <h2 className="font-semibold">{dict.courseDetail.format}</h2>
          <p className="mt-2 text-sm text-navy/70">{course.format[locale]}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-navy/8">
          <h2 className="font-semibold">{dict.courseDetail.duration}</h2>
          <p className="mt-2 text-sm text-navy/70">{course.durationFees[locale]}</p>
        </div>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl">{dict.courseDetail.faq}</h2>
        {course.faqs[locale].map((item) => (
          <details key={item.q} className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-navy/8">
            <summary className="cursor-pointer font-semibold">{item.q}</summary>
            <p className="mt-2 text-sm text-navy/70">{item.a}</p>
          </details>
        ))}
      </section>
      <Link href={localizedPath(locale, `/trial?course=${course.slug}`)} className={cn(buttonVariants({ variant: "gold", size: "lg" }), "mt-10")}>
        {dict.courseDetail.trial}
      </Link>
    </article>
  );
}

async function CourseDetailParams({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  return <CourseDetailContent locale={raw} slug={slug} />;
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <CourseDetailParams params={params} />
    </Suspense>
  );
}

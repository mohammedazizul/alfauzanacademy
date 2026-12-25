import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, type Locale } from "@/lib/config";
import { getPublicCourses } from "@/lib/public-content";
import { getDictionary, localizedPath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.coursesTitle };
}

async function CoursesContent({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const courses = await getPublicCourses();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-4xl md:text-5xl">{dict.courses.title}</h1>
      <p className="mt-3 max-w-2xl text-navy/70">{dict.courses.description}</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {courses.map((course) => (
          <article key={course.slug} className="overflow-hidden rounded-3xl bg-white ring-1 ring-navy/8">
            <div className="relative h-52">
              <Image src={course.image} alt={course.name[locale]} fill className="object-cover" />
            </div>
            <div className="p-6">
              <h2 className="font-display text-3xl">{course.name[locale]}</h2>
              <p className="mt-2 text-navy/70">{course.short[locale]}</p>
              <div className="mt-5 flex gap-2">
                <Link href={localizedPath(locale, `/courses/${course.slug}`)} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
                  {dict.courses.view}
                </Link>
                <Link href={localizedPath(locale, `/trial?course=${course.slug}`)} className={cn(buttonVariants({ size: "sm" }))}>
                  {dict.courses.trial}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

async function CoursesParams({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <CoursesContent locale={raw} />;
}

export default function CoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <CoursesParams params={params} />
    </Suspense>
  );
}

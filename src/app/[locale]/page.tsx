import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Homepage } from "@/components/home/homepage";
import { isLocale, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";
import { getApprovedTestimonials, getPublicCourses, getPublishedArticles, getPublishedFaqs } from "@/lib/public-content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);
  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      locale: raw === "bn" ? "bn_BD" : "en_US",
      type: "website",
    },
  };
}

async function HomeContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const [courses, testimonials, articles, faqs] = await Promise.all([
    getPublicCourses(),
    getApprovedTestimonials(),
    getPublishedArticles(),
    getPublishedFaqs(),
  ]);
  return (
    <Homepage
      locale={locale}
      dict={getDictionary(locale)}
      courses={courses}
      testimonials={testimonials}
      articles={articles}
      faqs={faqs}
    />
  );
}

export default function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <HomeContent params={params} />
    </Suspense>
  );
}

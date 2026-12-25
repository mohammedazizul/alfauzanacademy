import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, isLocale, type Locale } from "@/lib/config";
import { getDictionary, localizedPath } from "@/lib/i18n";
import { readStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.resourcesTitle };
}

async function ResourcesContent({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const store = await readStore();
  const articles = store.articles.filter((article) => article.published);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-4xl md:text-5xl">{dict.resources.title}</h1>
      <p className="mt-3 max-w-2xl text-navy/70">{dict.resources.description}</p>
      <a href={siteConfig.facebookUrl} className={cn(buttonVariants(), "mt-6")} target="_blank" rel="noopener noreferrer">
        {dict.resources.facebookCta}
      </a>
      <div className="mt-10 grid gap-5">
        {articles.length === 0 && <p className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">{dict.resources.empty}</p>}
        {articles.map((article) => (
          <article key={article.id} className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
            <h2 className="font-display text-2xl">{article.title}</h2>
            <p className="mt-2 text-navy/70">{article.excerpt}</p>
            <Link href={localizedPath(locale, `/resources/${article.slug}`)} className="mt-3 inline-block text-sm font-semibold text-teal">
              {dict.resources.read}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

async function ResourcesParams({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ResourcesContent locale={raw} />;
}

export default function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <ResourcesParams params={params} />
    </Suspense>
  );
}

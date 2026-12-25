import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/config";
import { readStore } from "@/lib/store";

async function ArticleContent({ slug }: { slug: string }) {
  const store = await readStore();
  const article = store.articles.find((item) => item.slug === slug && item.published);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">{article.title}</h1>
      <p className="mt-6 whitespace-pre-wrap leading-7 text-navy/80">{article.body}</p>
    </article>
  );
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <ArticleParams params={params} />
    </Suspense>
  );
}

async function ArticleParams({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  return <ArticleContent slug={slug} />;
}

import Image from "next/image";
import Link from "next/link";
import { BookOpen, Globe, GraduationCap, Sparkles, Users, Wifi } from "lucide-react";
import { GeometricPattern } from "@/components/brand/pattern";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, type Locale } from "@/lib/config";
import type { Course } from "@/lib/courses";
import type { ArticleRecord, FaqRecord, TestimonialRecord } from "@/lib/store";
import { localizedPath } from "@/lib/i18n";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/messages";

const trustIcons = [Wifi, Users, GraduationCap, Sparkles];

export function Homepage({
  locale,
  dict,
  courses,
  testimonials,
  articles,
  faqs,
}: {
  locale: Locale;
  dict: Dictionary;
  courses: Course[];
  testimonials: TestimonialRecord[];
  articles: ArticleRecord[];
  faqs: FaqRecord[];
}) {
  const trust = [dict.trust.online, dict.trust.ages, dict.trust.levels, dict.trust.trial];
  const faqItems = faqs.length
    ? faqs.map((item) => ({ q: item.question, a: item.answer }))
    : dict.faq.items;

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-ivory">
        <GeometricPattern className="absolute -right-10 top-0 h-72 w-72 text-gold/20" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div className="reveal">
            <p className="text-sm uppercase tracking-[0.24em] text-gold">{dict.hero.eyebrow}</p>
            <h1 className={cn("mt-4 font-display text-4xl leading-tight md:text-6xl", locale === "bn" && "font-bengali")}>
              {dict.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ivory/80 md:text-lg">{dict.hero.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={localizedPath(locale, "/trial")} className={cn(buttonVariants({ variant: "gold", size: "lg" }))}>
                {dict.hero.primaryCta}
              </Link>
              <Link href={localizedPath(locale, "/courses")} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-ivory/30 bg-transparent text-ivory hover:bg-white/10 hover:text-white")}>
                {dict.hero.secondaryCta}
              </Link>
            </div>
            <p className="mt-6 text-sm text-gold">{dict.hero.badge}</p>
          </div>
          <div className="reveal relative">
            <div className="overflow-hidden rounded-[2rem] rounded-t-[7rem] border border-gold/30 shadow-2xl">
              <Image
                src="/images/cover.jpg"
                alt="Al-Fauzan Academy — for all ages and all levels"
                width={1200}
                height={810}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-navy/8 bg-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((item, index) => {
            const Icon = trustIcons[index];
            return (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-ivory px-4 py-4">
                <Icon className="h-5 w-5 text-teal" />
                <p className="text-sm font-medium">{item}</p>
              </div>
            );
          })}
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 pb-8 text-sm text-navy/70 sm:flex-row sm:items-center sm:justify-between">
          <a href={siteConfig.facebookUrl} className="font-medium text-teal hover:underline" target="_blank" rel="noopener noreferrer">
            {dict.trust.facebook}
          </a>
          <p>{dict.trust.facebookNote}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20" id="courses">
        <p className="text-sm uppercase tracking-[0.2em] text-teal">{dict.courses.eyebrow}</p>
        <h2 className="mt-2 font-display text-4xl">{dict.courses.title}</h2>
        <p className="mt-3 max-w-2xl text-navy/70">{dict.courses.description}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <article key={course.slug} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy/8">
              <div className="relative h-48">
                <Image src={course.image} alt={course.name[locale]} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{course.name[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{course.short[locale]}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-teal">
                  {dict.courses.audience}: {course.audience[locale]}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href={localizedPath(locale, `/courses/${course.slug}`)} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
                    {dict.courses.view}
                  </Link>
                  <Link href={localizedPath(locale, `/trial?course=${course.slug}`)} className={cn(buttonVariants({ variant: "primary", size: "sm" }))}>
                    {dict.courses.trial}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-[2rem]">
            <Image src="/images/about.jpg" alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-teal">{dict.about.eyebrow}</p>
            <h2 className="mt-2 font-display text-4xl">{dict.about.title}</h2>
            <p className="mt-4 leading-7 text-navy/75">{dict.about.intro}</p>
            <h3 className="mt-6 font-display text-2xl text-teal">{dict.about.philosophyTitle}</h3>
            <p className="mt-2 leading-7 text-navy/75">{dict.about.philosophy}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-ivory p-5">
                <h4 className="font-semibold">{dict.about.missionTitle}</h4>
                <p className="mt-2 text-sm leading-6 text-navy/70">{dict.about.mission}</p>
              </div>
              <div className="rounded-2xl bg-ivory p-5">
                <h4 className="font-semibold">{dict.about.visionTitle}</h4>
                <p className="mt-2 text-sm leading-6 text-navy/70">{dict.about.vision}</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-navy/50">{dict.about.pending}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-sm uppercase tracking-[0.2em] text-teal">{dict.why.eyebrow}</p>
        <h2 className="mt-2 font-display text-4xl">{dict.why.title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dict.why.items.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
              <BookOpen className="h-5 w-5 text-gold" />
              <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-navy/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy py-20 text-ivory">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm uppercase tracking-[0.2em] text-gold">{dict.how.eyebrow}</p>
          <h2 className="mt-2 font-display text-4xl">{dict.how.title}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {dict.how.steps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-white/10 p-5">
                <p className="font-display text-3xl text-gold">0{index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ivory/70">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-sm uppercase tracking-[0.2em] text-teal">{dict.teachers.eyebrow}</p>
        <h2 className="mt-2 font-display text-4xl">{dict.teachers.title}</h2>
        <p className="mt-3 max-w-2xl text-navy/70">{dict.teachers.description}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <article key={n} className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
              <div className="flex h-40 items-center justify-center rounded-2xl bg-ivory text-sm text-navy/50">
                {dict.teachers.placeholderBadge}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gold">{dict.teachers.placeholderBadge}</p>
              <h3 className="mt-1 font-display text-2xl">{dict.teachers.placeholderName}</h3>
              <p className="text-sm text-teal">{dict.teachers.placeholderRole}</p>
              <p className="mt-3 text-sm leading-6 text-navy/70">{dict.teachers.placeholderBio}</p>
            </article>
          ))}
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="font-display text-4xl">{dict.testimonials.title}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {testimonials.map((item) => (
                <blockquote key={item.id} className="rounded-3xl bg-ivory p-6">
                  <p className="leading-7 text-navy/80">“{item.quote}”</p>
                  <footer className="mt-4 text-sm font-semibold text-teal">{item.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm uppercase tracking-[0.2em] text-teal">{dict.resources.eyebrow}</p>
          <h2 className="mt-2 font-display text-4xl">{dict.resources.title}</h2>
          <p className="mt-3 max-w-2xl text-navy/70">{dict.resources.description}</p>
          <a
            href={siteConfig.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "primary" }), "mt-6")}
          >
            <Globe className="h-4 w-4" />
            {dict.resources.facebookCta}
          </a>
          {articles.length > 0 && (
            <div className="mt-8 grid gap-4">
              {articles.slice(0, 3).map((article) => (
                <article key={article.id} className="rounded-3xl bg-ivory p-6">
                  <h3 className="font-display text-2xl">{article.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-navy/70">{article.excerpt}</p>
                  <Link href={localizedPath(locale, `/resources/${article.slug}`)} className="mt-3 inline-block text-sm font-semibold text-teal">
                    {dict.resources.read}
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-sm uppercase tracking-[0.2em] text-teal">{dict.faq.eyebrow}</p>
        <h2 className="mt-2 font-display text-4xl">{dict.faq.title}</h2>
        <div className="mt-8 divide-y divide-navy/10 rounded-3xl bg-white ring-1 ring-navy/8">
          {faqItems.map((item) => (
            <details key={item.q} className="group px-6 py-5">
              <summary className="cursor-pointer list-none font-semibold marker:content-none">{item.q}</summary>
              <p className="mt-3 text-sm leading-6 text-navy/70">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-teal py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center">
          <h2 className="max-w-xl font-display text-4xl">{dict.cta.title}</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={localizedPath(locale, "/trial")} className={cn(buttonVariants({ variant: "gold", size: "lg" }))}>
              {dict.cta.trial}
            </Link>
            <a href={getWhatsAppUrl({ locale })} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white")}>
              {dict.cta.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

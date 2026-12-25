import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/booking/contact-form";
import { siteConfig, isLocale, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.contactTitle };
}

async function ContactContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl md:text-5xl">{dict.contact.title}</h1>
        <p className="mt-3 leading-7 text-navy/70">{dict.contact.description}</p>
        <ul className="mt-8 space-y-3 text-navy/80">
          <li>{siteConfig.address.line}</li>
          <li>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </li>
          <li>
            <a href={getWhatsAppUrl({ locale })}>{siteConfig.whatsapp.primary.display}</a>
          </li>
          <li>
            <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </li>
        </ul>
      </div>
      <ContactForm dict={dict} />
    </div>
  );
}

export default function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center">Loading…</div>}>
      <ContactContent params={params} />
    </Suspense>
  );
}

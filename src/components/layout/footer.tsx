import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { VersionCopyright } from "@/components/layout/version-copyright";
import { developerGithubHandle, developerGithubUrl } from "@/lib/app-meta";
import { siteConfig, type Locale } from "@/lib/config";
import { courses } from "@/lib/courses";
import { localizedPath } from "@/lib/i18n";
import type { Dictionary } from "@/messages";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="mt-auto bg-navy text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo locale={locale} tone="light" />
          <p className="mt-4 text-sm leading-6 text-ivory/75">{dict.footer.intro}</p>
          <p className="mt-3 font-display text-gold">{locale === "bn" ? siteConfig.taglineBn : siteConfig.tagline}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">{dict.footer.explore}</h2>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li><Link href={localizedPath(locale, "/about")}>{dict.nav.about}</Link></li>
            <li><Link href={localizedPath(locale, "/courses")}>{dict.nav.courses}</Link></li>
            <li><Link href={localizedPath(locale, "/teachers")}>{dict.nav.teachers}</Link></li>
            <li><Link href={localizedPath(locale, "/resources")}>{dict.nav.resources}</Link></li>
            <li><Link href={localizedPath(locale, "/contact")}>{dict.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">{dict.footer.courses}</h2>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            {courses.map((course) => (
              <li key={course.slug}>
                <Link href={localizedPath(locale, `/courses/${course.slug}`)}>{course.name[locale]}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">{dict.footer.contact}</h2>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>{siteConfig.address.line}</li>
            <li>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <a href={`https://wa.me/${siteConfig.whatsapp.primary.waMe}`}>{siteConfig.whatsapp.primary.display}</a>
            </li>
            <li>
              <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer">
                {dict.footer.facebook}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-4 text-sm text-ivory/70">
            <Link href={localizedPath(locale, "/privacy")}>{dict.footer.privacy}</Link>
            <Link href={localizedPath(locale, "/terms")}>{dict.footer.terms}</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-ivory/60">
        <p>
          {dict.footer.madeWithCareBy}{" "}
          <a
            href={developerGithubUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="underline-offset-2 hover:underline"
          >
            @{developerGithubHandle}
          </a>
        </p>
        <p className="mt-1">
          <VersionCopyright rights={dict.footer.rights} />
        </p>
      </div>
    </footer>
  );
}

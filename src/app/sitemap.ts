import type { MetadataRoute } from "next";
import { locales, siteConfig } from "@/lib/config";
import { courses } from "@/lib/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/courses", "/teachers", "/resources", "/contact", "/trial", "/privacy", "/terms"];
  return locales.flatMap((locale) => [
    ...pages.map((page) => ({
      url: `${siteConfig.url}/${locale}${page}`,
      lastModified: "2026-12-24",
    })),
    ...courses.map((course) => ({
      url: `${siteConfig.url}/${locale}/courses/${course.slug}`,
      lastModified: "2026-12-24",
    })),
  ]);
}

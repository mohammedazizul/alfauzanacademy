import { siteConfig } from "@/lib/config";
import { courses } from "@/lib/courses";

export function OrganisationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.whatsapp.primary.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Madinat Al-Amal",
      addressLocality: "Nasr City",
      addressCountry: "EG",
      postalCode: "11855",
    },
    sameAs: [siteConfig.facebookUrl],
    description: siteConfig.descriptionEn,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function CourseJsonLd({ slug }: { slug: string }) {
  const course = courses.find((item) => item.slug === slug);
  if (!course) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name.en,
    description: course.short.en,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

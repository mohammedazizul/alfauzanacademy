import { siteConfig, type Locale } from "@/lib/config";

export function getWhatsAppUrl(options?: {
  locale?: Locale;
  courseName?: string;
  enquiryRef?: string;
}) {
  const locale = options?.locale ?? "bn";
  const base =
    locale === "bn"
      ? siteConfig.defaultWhatsAppMessageBn
      : siteConfig.defaultWhatsAppMessage;

  const parts: string[] = [base];
  if (options?.courseName) {
    parts.push(
      locale === "bn"
        ? `কোর্স: ${options.courseName}`
        : `Course: ${options.courseName}`,
    );
  }
  if (options?.enquiryRef) {
    parts.push(
      locale === "bn"
        ? `অনুসন্ধান নম্বর: ${options.enquiryRef}`
        : `Enquiry reference: ${options.enquiryRef}`,
    );
  }

  const text = encodeURIComponent(parts.join("\n"));
  return `https://wa.me/${siteConfig.whatsapp.primary.waMe}?text=${text}`;
}

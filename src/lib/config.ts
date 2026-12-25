export const siteConfig = {
  name: "Al-Fauzan Academy",
  nameBn: "আল-ফাউজান একাডেমি",
  tagline: "Learn • Understand • Practise",
  taglineBn: "শিখুন • বুঝুন • আমল করুন।",
  description:
    "বিশুদ্ধ তাজবীদসহ কুরআন শিক্ষা, হিফযুল কুরআন, আকিদা, মাসআলা-মাসায়েল ও প্রয়োজনীয় দ্বীনি শিক্ষার নির্ভরযোগ্য অনলাইন প্ল্যাটফর্ম।",
  descriptionEn:
    "A trusted online platform for Quran education with authentic Tajweed, Hifzul Quran, Aqidah, practical Islamic rulings, and essential Islamic knowledge.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  facebookUrl: "https://www.facebook.com/people/Al-Fauzan-Academy/61585293699035",
  facebookFollowersLabel: "10K",
  email: "alfauzanfqa@gmail.com",
  address: {
    line: "Madinat Al-Amal, Nasr City, Egypt, 11855",
    locality: "Nasr City",
    region: "Cairo",
    country: "EG",
  },
  hours: "Always open",
  whatsapp: {
    primary: {
      e164: "+8801768994765",
      display: "+880 1768-994765",
      waMe: "8801768994765",
    },
    secondary: {
      e164: "+201274666335",
      display: "+20 127 466 6335",
      waMe: "201274666335",
      note: "Listed on the Facebook page as a website link.",
    },
  },
  defaultWhatsAppMessage:
    "Assalamu Alaikum! I am interested in learning more about Al-Fauzan Academy and would like to book a free trial class.",
  defaultWhatsAppMessageBn:
    "আসসালামু আলাইকুম! আমি আল-ফাউজান একাডেমি সম্পর্কে জানতে চাই এবং একটি ফ্রি ট্রায়াল ক্লাস বুক করতে চাই।",
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  },
} as const;

export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "bn";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

import type { Locale } from "@/lib/config";

export type Course = {
  slug: string;
  image: string;
  name: Record<Locale, string>;
  short: Record<Locale, string>;
  audience: Record<Locale, string>;
  overview: Record<Locale, string>;
  objectives: Record<Locale, string[]>;
  curriculum: Record<Locale, string[]>;
  requirements: Record<Locale, string>;
  format: Record<Locale, string>;
  durationFees: Record<Locale, string>;
  faqs: Record<Locale, { q: string; a: string }[]>;
};

export const courses: Course[] = [
  {
    slug: "quran-reading-tajweed",
    image: "/images/courses/quran-tajweed.jpg",
    name: { bn: "কুরআন রিডিং ও তাজবীদ", en: "Quran Reading & Tajweed" },
    short: {
      bn: "বিশুদ্ধ তাজবীদসহ কুরআন তিলাওয়াত শেখা ও শুদ্ধ করা।",
      en: "Learn and refine Quran recitation with authentic Tajweed.",
    },
    audience: { bn: "শিশু ও প্রাপ্তবয়স্ক, সব স্তর", en: "Children and adults, all levels" },
    overview: {
      bn: "একাডেমির প্রকাশিত কুরআন রিডিং প্রোগ্রামের সঙ্গে মিল রেখে এই পাতায় তাজবীদসহ তিলাওয়াতের পরিচিতি দেওয়া হয়েছে। বিস্তারিত পাঠ্যক্রম একাডেমি নিশ্চিত করবে।",
      en: "This page introduces Quran reading with Tajweed, in line with the academy’s published Quran Reading programme. Detailed curriculum will be confirmed by the academy.",
    },
    objectives: {
      bn: ["আরবি হরফ ও উচ্চারণ মজবুত করা", "তাজবীদের মৌলিক নিয়ম অনুশীলন", "আত্মবিশ্বাসের সঙ্গে তিলাওয়াত"],
      en: ["Strengthen Arabic letters and pronunciation", "Practise foundational Tajweed rules", "Recite with growing confidence"],
    },
    curriculum: {
      bn: ["ভিত্তি ও উচ্চারণ", "তিলাওয়াত অনুশীলন", "তাজবীদের প্রয়োগ"],
      en: ["Foundations and pronunciation", "Recitation practice", "Applied Tajweed"],
    },
    requirements: {
      bn: "সব স্তরের শিক্ষার্থী অনুসন্ধান করতে পারেন। সঠিক স্তর একাডেমি নির্ধারণ করবে।",
      en: "Learners of all levels may enquire. The academy will confirm the appropriate starting point.",
    },
    format: {
      bn: "অনলাইন ক্লাস। নির্দিষ্ট মাধ্যম ও সময় একাডেমি জানাবে।",
      en: "Online classes. The academy will confirm the platform and timetable.",
    },
    durationFees: {
      bn: "মেয়াদ ও ফি এখনো প্রকাশ করা হয়নি। একাডেমির সঙ্গে যোগাযোগ করুন।",
      en: "Duration and fees are not yet published. Please contact the academy.",
    },
    faqs: {
      bn: [{ q: "নতুনরা কি শুরু করতে পারবেন?", a: "একাডেমি সব স্তরের শিক্ষার্থীদের কথা বলেছে। আপনার স্তর জানিয়ে ট্রায়ালের অনুরোধ করুন।" }],
      en: [{ q: "Can beginners start?", a: "The academy welcomes all levels. Share your current level in the trial request." }],
    },
  },
  {
    slug: "hifzul-quran",
    image: "/images/courses/hifz.jpg",
    name: { bn: "হিফযুল কুরআন", en: "Hifzul Quran" },
    short: {
      bn: "কুরআন মুখস্থ ও পুনরাবৃত্তির জন্য হিফয প্রোগ্রাম।",
      en: "A Hifz programme for Quran memorisation and revision.",
    },
    audience: { bn: "শিশু ও প্রাপ্তবয়স্ক, সব স্তর", en: "Children and adults, all levels" },
    overview: {
      bn: "একাডেমির কভার ও পরিচিতিতে হিফযুল কুরআন একটি প্রধান প্রোগ্রাম হিসেবে উল্লেখ আছে। মুখস্থের পরিকল্পনা শিক্ষার্থীর স্তর অনুযায়ী একাডেমি ঠিক করবে।",
      en: "Hifzul Quran is listed as a core academy programme. Memorisation plans are arranged by the academy according to the learner’s level.",
    },
    objectives: {
      bn: ["নিয়মিত মুখস্থের অভ্যাস", "পূর্বের অংশ পুনরাবৃত্তি", "শুদ্ধ তিলাওয়াত বজায় রাখা"],
      en: ["Build a consistent memorisation habit", "Revise previously learned portions", "Maintain accurate recitation"],
    },
    curriculum: {
      bn: ["স্তর নির্ণয়", "নতুন সবক", "পুনরাবৃত্তি"],
      en: ["Level review", "New memorisation", "Revision"],
    },
    requirements: {
      bn: "সাধারণত কুরআন পড়ার ভিত্তি থাকা সহায়ক। প্রবেশের শর্ত একাডেমি নিশ্চিত করবে।",
      en: "A foundation in Quran reading is usually helpful. Entry requirements will be confirmed by the academy.",
    },
    format: {
      bn: "অনলাইন ক্লাস। বিস্তারিত একাডেমি জানাবে।",
      en: "Online classes. Details will be confirmed by the academy.",
    },
    durationFees: {
      bn: "মেয়াদ ও ফি একাডেমির সঙ্গে যোগাযোগ করে জানুন।",
      en: "Contact the academy for duration and fees.",
    },
    faqs: {
      bn: [{ q: "হিফয কি সব বয়সের জন্য?", a: "একাডেমি সব বয়স ও সব স্তরের কথা বলেছে। উপযোগিতা একাডেমি আলোচনা করবে।" }],
      en: [{ q: "Is Hifz for every age?", a: "The academy welcomes all ages and levels. Suitability is discussed with the academy." }],
    },
  },
  {
    slug: "quran-for-kids",
    image: "/images/courses/kids.jpg",
    name: { bn: "শিশুদের কুরআন", en: "Quran for Kids" },
    short: {
      bn: "শিশুদের জন্য কুরআন পাঠ ও দ্বীনি শিক্ষার সূচনা।",
      en: "A starting path for children learning to read the Quran.",
    },
    audience: { bn: "শিশু; অভিভাবকের তত্ত্বাবধানে", en: "Children, with a parent or guardian" },
    overview: {
      bn: "একাডেমি শিশু ও প্রাপ্তবয়স্ক উভয়ের জন্য কুরআন শিক্ষার কথা বলে। শিশুর অনুসন্ধান অভিভাবক পাঠাবেন।",
      en: "The academy offers Quran learning for children and adults. A parent or guardian should submit a child’s enquiry.",
    },
    objectives: {
      bn: ["কুরআনের সঙ্গে পরিচয়", "ধাপে ধাপে পড়া শেখা", "নিয়মিত অনুশীলনের অভ্যাস"],
      en: ["Become familiar with the Quran", "Learn to read step by step", "Build a regular practice habit"],
    },
    curriculum: {
      bn: ["ভিত্তি পাঠ", "পড়ার অনুশীলন", "ছোট ছোট পুনরাবৃত্তি"],
      en: ["Foundational reading", "Guided practice", "Short revision"],
    },
    requirements: {
      bn: "অভিভাবকের অনুসন্ধান প্রয়োজন। বয়স ও স্তর একাডেমি আলোচনা করবে।",
      en: "A parent or guardian enquiry is required. Age and level are discussed with the academy.",
    },
    format: {
      bn: "অনলাইন ক্লাস। শিশুর ক্লাসের ব্যবস্থা একাডেমি জানাবে।",
      en: "Online classes. Arrangements for children will be confirmed by the academy.",
    },
    durationFees: {
      bn: "ফি ও সময়সূচি একাডেমির কাছে জানুন।",
      en: "Ask the academy for fees and schedules.",
    },
    faqs: {
      bn: [{ q: "অভিভাবক কি ক্লাসে থাকতে পারবেন?", a: "শিশুর ক্লাসের ব্যবস্থা একাডেমি নিশ্চিত করবে।" }],
      en: [{ q: "Can a parent sit in?", a: "Class arrangements for children will be confirmed by the academy." }],
    },
  },
  {
    slug: "quran-for-adults",
    image: "/images/courses/adults.jpg",
    name: { bn: "প্রাপ্তবয়স্কদের কুরআন", en: "Quran for Adults" },
    short: {
      bn: "প্রাপ্তবয়স্কদের তিলাওয়াত শেখা বা শুদ্ধ করার পথ।",
      en: "A path for adults beginning or improving Quran recitation.",
    },
    audience: { bn: "প্রাপ্তবয়স্ক শিক্ষার্থী", en: "Adult learners" },
    overview: {
      bn: "যারা নতুন করে শুরু করতে চান বা তিলাওয়াত শুদ্ধ করতে চান, তাদের জন্য একাডেমি সব স্তরের কথা বলেছে।",
      en: "The academy welcomes adults who are beginning or seeking to improve their recitation.",
    },
    objectives: {
      bn: ["নিজের গতিতে ভিত্তি গড়া", "তিলাওয়াত শুদ্ধ করা", "নিয়মিত পাঠের অভ্যাস"],
      en: ["Build foundations at a suitable pace", "Improve recitation accuracy", "Develop a regular reading habit"],
    },
    curriculum: {
      bn: ["স্তর নির্ণয়", "তিলাওয়াত অনুশীলন", "তাজবীদের প্রয়োগ"],
      en: ["Level review", "Recitation practice", "Applied Tajweed"],
    },
    requirements: {
      bn: "সব স্তরের প্রাপ্তবয়স্ক অনুসন্ধান করতে পারেন।",
      en: "Adults of all levels may enquire.",
    },
    format: {
      bn: "অনলাইন ক্লাস। সময় একাডেমির সঙ্গে ঠিক করা হয়।",
      en: "Online classes. Times are arranged with the academy.",
    },
    durationFees: {
      bn: "মেয়াদ ও ফি প্রকাশিত হয়নি।",
      en: "Duration and fees are not published.",
    },
    faqs: {
      bn: [{ q: "কাজের পাশাপাশি কি পড়া যাবে?", a: "পছন্দের সময় ট্রায়াল ফর্মে জানান। একাডেমি সম্ভাব্য সময় নিয়ে আলোচনা করবে।" }],
      en: [{ q: "Can I study alongside work?", a: "Share your preferred time in the trial form. The academy will discuss possible slots." }],
    },
  },
  {
    slug: "arabic-language",
    image: "/images/courses/arabic.jpg",
    name: { bn: "আরবি ভাষা", en: "Arabic Language" },
    short: {
      bn: "কুরআন ও দ্বীনি পাঠের সহায়ক আরবি ভাষা শিক্ষা।",
      en: "Arabic study to support Quran reading and Islamic learning.",
    },
    audience: { bn: "শিশু ও প্রাপ্তবয়স্ক, সব স্তর", en: "Children and adults, all levels" },
    overview: {
      bn: "একাডেমির কভারে আরবি ভাষা একটি প্রোগ্রাম হিসেবে উল্লেখ আছে। স্তর ও পাঠ্যক্রম একাডেমি নিশ্চিত করবে।",
      en: "Arabic Language is listed on the academy cover. Level and curriculum will be confirmed by the academy.",
    },
    objectives: {
      bn: ["আরবি হরফ ও শব্দ পরিচিতি", "পড়ার ভিত্তি", "কুরআনের ভাষার সঙ্গে সংযোগ"],
      en: ["Become familiar with Arabic letters and words", "Build a reading foundation", "Connect language study with the Quran"],
    },
    curriculum: {
      bn: ["বর্ণ ও উচ্চারণ", "প্রাথমিক শব্দ", "পড়ার অনুশীলন"],
      en: ["Letters and pronunciation", "Foundational vocabulary", "Reading practice"],
    },
    requirements: {
      bn: "নতুন শিক্ষার্থীরাও অনুসন্ধান করতে পারেন।",
      en: "Beginners may enquire.",
    },
    format: {
      bn: "অনলাইন ক্লাস। বিস্তারিত একাডেমি জানাবে।",
      en: "Online classes. Details will be confirmed by the academy.",
    },
    durationFees: {
      bn: "ফি ও মেয়াদ একাডেমির কাছে জানুন।",
      en: "Contact the academy for fees and duration.",
    },
    faqs: {
      bn: [{ q: "আরবি না জানলে কি শুরু করা যায়?", a: "সব স্তরের কথা বলা হয়েছে। আপনার স্তর ট্রায়াল ফর্মে জানান।" }],
      en: [{ q: "Can I start with no Arabic?", a: "The academy welcomes all levels. Share your current level in the trial form." }],
    },
  },
  {
    slug: "islamic-studies",
    image: "/images/courses/islamic-studies.jpg",
    name: { bn: "ইসলামিক স্টাডিজ", en: "Islamic Studies" },
    short: {
      bn: "আকিদা, মাসআলা-মাসায়েল ও প্রয়োজনীয় দ্বীনি শিক্ষা।",
      en: "Aqidah, practical rulings, and essential Islamic knowledge.",
    },
    audience: { bn: "শিশু ও প্রাপ্তবয়স্ক, সব স্তর", en: "Children and adults, all levels" },
    overview: {
      bn: "একাডেমির পরিচিতিতে আকিদা, মাসআলা-মাসায়েল ও প্রয়োজনীয় দ্বীনি শিক্ষার কথা রয়েছে। বিষয়ভিত্তিক পাঠ্যক্রম একাডেমি নিশ্চিত করবে।",
      en: "The academy introduction mentions Aqidah, practical rulings, and essential Islamic knowledge. The subject curriculum will be confirmed by the academy.",
    },
    objectives: {
      bn: ["মৌলিক আকিদা জানা", "প্রয়োজনীয় মাসআলা বোঝা", "জ্ঞানকে আমলে আনা"],
      en: ["Learn foundational Aqidah", "Understand essential practical rulings", "Connect knowledge with practice"],
    },
    curriculum: {
      bn: ["আকিদার ভিত্তি", "প্রয়োজনীয় মাসআলা", "দৈনন্দিন আমল"],
      en: ["Foundations of Aqidah", "Essential rulings", "Everyday practice"],
    },
    requirements: {
      bn: "সব স্তরের শিক্ষার্থী অনুসন্ধান করতে পারেন।",
      en: "Learners of all levels may enquire.",
    },
    format: {
      bn: "অনলাইন ক্লাস। বিস্তারিত একাডেমি জানাবে।",
      en: "Online classes. Details will be confirmed by the academy.",
    },
    durationFees: {
      bn: "ফি ও মেয়াদ প্রকাশিত হয়নি।",
      en: "Fees and duration are not published.",
    },
    faqs: {
      bn: [{ q: "শিশুরা কি এই কোর্সে অংশ নিতে পারবে?", a: "একাডেমি সব বয়সের কথা বলেছে। শিশুর জন্য অভিভাবক অনুসন্ধান পাঠাবেন।" }],
      en: [{ q: "Can children join this course?", a: "The academy welcomes all ages. A parent or guardian should enquire for a child." }],
    },
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

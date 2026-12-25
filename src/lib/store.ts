import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { courses as seedCourses, type Course } from "@/lib/courses";
import type { EnquiryStatus } from "@/lib/validations";

export type EnquiryRecord = {
  id: string;
  reference: string;
  type: "trial" | "contact";
  name: string;
  whatsapp: string;
  email?: string;
  ageGroup?: string;
  course?: string;
  level?: string;
  preferredLanguage?: string;
  preferredTime?: string;
  timezone?: string;
  notes?: string;
  message?: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
};

export type TeacherRecord = {
  id: string;
  name: string;
  qualifications: string;
  specialisation: string;
  bio: string;
  photo?: string;
  published: boolean;
  placeholder: boolean;
};

export type TestimonialRecord = {
  id: string;
  name: string;
  quote: string;
  videoUrl?: string;
  approved: boolean;
};

export type ArticleRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  published: boolean;
  createdAt: string;
};

export type FaqRecord = {
  id: string;
  question: string;
  answer: string;
  published: boolean;
};

export type StoreData = {
  enquiries: EnquiryRecord[];
  courses: Course[];
  teachers: TeacherRecord[];
  testimonials: TestimonialRecord[];
  articles: ArticleRecord[];
  faqs: FaqRecord[];
};

const storePath = path.join(process.cwd(), "data", "store.json");

const placeholderTeachers: TeacherRecord[] = [1, 2, 3].map((n) => ({
  id: `placeholder-${n}`,
  name: "Teacher profile pending",
  qualifications: "To be confirmed",
  specialisation: "To be confirmed",
  bio: "Development placeholder. Authentic teacher information has not been provided.",
  published: false,
  placeholder: true,
}));

function defaultStore(): StoreData {
  return {
    enquiries: [],
    courses: seedCourses,
    teachers: placeholderTeachers,
    testimonials: [],
    articles: [],
    faqs: [],
  };
}

async function ensureStore() {
  await mkdir(path.dirname(storePath), { recursive: true });
  try {
    await readFile(storePath, "utf8");
  } catch {
    await writeFile(storePath, JSON.stringify(defaultStore(), null, 2));
  }
}

export async function readStore(): Promise<StoreData> {
  try {
    const raw = await readFile(storePath, "utf8");
    const parsed = JSON.parse(raw) as StoreData;
    return {
      ...defaultStore(),
      ...parsed,
      courses: parsed.courses?.length ? parsed.courses : seedCourses,
    };
  } catch {
    return defaultStore();
  }
}

export async function writeStore(data: StoreData) {
  await ensureStore();
  await writeFile(storePath, JSON.stringify(data, null, 2));
}

export function createReference() {
  const now = new Date();
  const stamp = now.toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = crypto.randomUUID().slice(0, 6).toUpperCase();
  return `AFA-${stamp}-${suffix}`;
}

export async function addEnquiry(
  input: Omit<EnquiryRecord, "id" | "reference" | "status" | "createdAt" | "updatedAt">,
) {
  const store = await readStore();
  const now = new Date().toISOString();
  const record: EnquiryRecord = {
    ...input,
    id: crypto.randomUUID(),
    reference: createReference(),
    status: "new",
    createdAt: now,
    updatedAt: now,
  };
  store.enquiries.unshift(record);
  await writeStore(store);
  return record;
}

export function toCsv(rows: EnquiryRecord[]) {
  const headers = [
    "reference",
    "type",
    "name",
    "whatsapp",
    "email",
    "ageGroup",
    "course",
    "level",
    "preferredLanguage",
    "preferredTime",
    "timezone",
    "status",
    "createdAt",
    "notes",
    "message",
  ];
  const escape = (value: unknown) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  return [headers.join(","), ...rows.map((row) => headers.map((key) => escape(row[key as keyof EnquiryRecord])).join(","))].join(
    "\n",
  );
}

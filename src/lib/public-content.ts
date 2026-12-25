import { courses as seedCourses } from "@/lib/courses";
import { readStore } from "@/lib/store";

export async function getPublicCourses() {
  const store = await readStore();
  return store.courses.length ? store.courses : seedCourses;
}

export async function getPublicCourse(slug: string) {
  const courses = await getPublicCourses();
  return courses.find((course) => course.slug === slug);
}

export async function getApprovedTestimonials() {
  const store = await readStore();
  return store.testimonials.filter((item) => item.approved && item.quote.trim());
}

export async function getPublishedArticles() {
  const store = await readStore();
  return store.articles.filter((article) => article.published);
}

export async function getPublishedFaqs() {
  const store = await readStore();
  return store.faqs.filter((faq) => faq.published && faq.question.trim() && faq.answer.trim());
}

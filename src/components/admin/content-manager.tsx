"use client";

import { useState } from "react";
import type { Course } from "@/lib/courses";
import type { ArticleRecord, FaqRecord, TeacherRecord, TestimonialRecord } from "@/lib/store";
import { Button } from "@/components/ui/button";

type ContentState = {
  courses: Course[];
  teachers: TeacherRecord[];
  testimonials: TestimonialRecord[];
  articles: ArticleRecord[];
  faqs: FaqRecord[];
};

export function ContentManager({ initial }: { initial: ContentState }) {
  const [data, setData] = useState(initial);
  const [saved, setSaved] = useState("");

  async function save() {
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaved(response.ok ? "Saved" : "Could not save");
  }

  return (
    <div className="mt-8 space-y-8">
      <section className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
        <h2 className="font-display text-2xl">Courses</h2>
        {data.courses.map((course, index) => (
          <div key={course.slug} className="mt-4 grid gap-2">
            <input
              className="rounded-xl border px-3 py-2"
              value={course.name.en}
              onChange={(e) => {
                const courses = [...data.courses];
                courses[index] = { ...course, name: { ...course.name, en: e.target.value } };
                setData({ ...data, courses });
              }}
            />
            <textarea
              className="rounded-xl border px-3 py-2"
              value={course.short.en}
              onChange={(e) => {
                const courses = [...data.courses];
                courses[index] = { ...course, short: { ...course.short, en: e.target.value } };
                setData({ ...data, courses });
              }}
            />
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
        <h2 className="font-display text-2xl">Teachers</h2>
        {data.teachers.map((teacher, index) => (
          <div key={teacher.id} className="mt-4 grid gap-2 md:grid-cols-2">
            <input
              className="rounded-xl border px-3 py-2"
              value={teacher.name}
              onChange={(e) => {
                const teachers = [...data.teachers];
                teachers[index] = { ...teacher, name: e.target.value, placeholder: false };
                setData({ ...data, teachers });
              }}
            />
            <input
              className="rounded-xl border px-3 py-2"
              value={teacher.specialisation}
              onChange={(e) => {
                const teachers = [...data.teachers];
                teachers[index] = { ...teacher, specialisation: e.target.value };
                setData({ ...data, teachers });
              }}
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={teacher.published}
                onChange={(e) => {
                  const teachers = [...data.teachers];
                  teachers[index] = { ...teacher, published: e.target.checked };
                  setData({ ...data, teachers });
                }}
              />
              Publish
            </label>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
        <h2 className="font-display text-2xl">Testimonials</h2>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setData({
              ...data,
              testimonials: [
                ...data.testimonials,
                { id: crypto.randomUUID(), name: "", quote: "", approved: false },
              ],
            })
          }
        >
          Add testimonial
        </Button>
        {data.testimonials.map((item, index) => (
          <div key={item.id} className="mt-4 grid gap-2">
            <input
              className="rounded-xl border px-3 py-2"
              placeholder="Name"
              value={item.name}
              onChange={(e) => {
                const testimonials = [...data.testimonials];
                testimonials[index] = { ...item, name: e.target.value };
                setData({ ...data, testimonials });
              }}
            />
            <textarea
              className="rounded-xl border px-3 py-2"
              placeholder="Quote"
              value={item.quote}
              onChange={(e) => {
                const testimonials = [...data.testimonials];
                testimonials[index] = { ...item, quote: e.target.value };
                setData({ ...data, testimonials });
              }}
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={item.approved}
                onChange={(e) => {
                  const testimonials = [...data.testimonials];
                  testimonials[index] = { ...item, approved: e.target.checked };
                  setData({ ...data, testimonials });
                }}
              />
              Approved for publication
            </label>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
        <h2 className="font-display text-2xl">Articles</h2>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setData({
              ...data,
              articles: [
                ...data.articles,
                {
                  id: crypto.randomUUID(),
                  slug: `article-${Date.now()}`,
                  title: "",
                  excerpt: "",
                  body: "",
                  published: false,
                  createdAt: new Date().toISOString(),
                },
              ],
            })
          }
        >
          Add article
        </Button>
        {data.articles.map((article, index) => (
          <div key={article.id} className="mt-4 grid gap-2">
            <input
              className="rounded-xl border px-3 py-2"
              placeholder="Title"
              value={article.title}
              onChange={(e) => {
                const articles = [...data.articles];
                articles[index] = { ...article, title: e.target.value };
                setData({ ...data, articles });
              }}
            />
            <textarea
              className="rounded-xl border px-3 py-2"
              placeholder="Body"
              value={article.body}
              onChange={(e) => {
                const articles = [...data.articles];
                articles[index] = { ...article, body: e.target.value, excerpt: e.target.value.slice(0, 140) };
                setData({ ...data, articles });
              }}
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={article.published}
                onChange={(e) => {
                  const articles = [...data.articles];
                  articles[index] = { ...article, published: e.target.checked };
                  setData({ ...data, articles });
                }}
              />
              Publish
            </label>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">
        <h2 className="font-display text-2xl">FAQs</h2>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setData({
              ...data,
              faqs: [...data.faqs, { id: crypto.randomUUID(), question: "", answer: "", published: false }],
            })
          }
        >
          Add FAQ
        </Button>
        {data.faqs.map((faq, index) => (
          <div key={faq.id} className="mt-4 grid gap-2">
            <input
              className="rounded-xl border px-3 py-2"
              value={faq.question}
              onChange={(e) => {
                const faqs = [...data.faqs];
                faqs[index] = { ...faq, question: e.target.value };
                setData({ ...data, faqs });
              }}
            />
            <textarea
              className="rounded-xl border px-3 py-2"
              value={faq.answer}
              onChange={(e) => {
                const faqs = [...data.faqs];
                faqs[index] = { ...faq, answer: e.target.value };
                setData({ ...data, faqs });
              }}
            />
          </div>
        ))}
      </section>

      <Button type="button" onClick={save}>
        Save content
      </Button>
      {saved && <p className="text-sm text-teal">{saved}</p>}
    </div>
  );
}

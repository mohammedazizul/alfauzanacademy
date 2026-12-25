import { Suspense } from "react";
import { AdminGuard } from "@/app/admin/layout";
import { ContentManager } from "@/components/admin/content-manager";
import { readStore } from "@/lib/store";

async function ContentPageInner() {
  const store = await readStore();
  return (
    <AdminGuard>
      <h1 className="font-display text-4xl">Content</h1>
      <p className="mt-2 text-sm text-navy/60">
        Manage courses, teachers, testimonials, articles and FAQs. Unpublished or unapproved items stay hidden from the public site.
      </p>
      <ContentManager
        initial={{
          courses: store.courses,
          teachers: store.teachers,
          testimonials: store.testimonials,
          articles: store.articles,
          faqs: store.faqs,
        }}
      />
    </AdminGuard>
  );
}

export default function AdminContentPage() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <ContentPageInner />
    </Suspense>
  );
}

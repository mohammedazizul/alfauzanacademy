import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readStore, writeStore, type StoreData } from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await readStore();
  return NextResponse.json({
    courses: store.courses,
    teachers: store.teachers,
    testimonials: store.testimonials,
    articles: store.articles,
    faqs: store.faqs,
  });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as Partial<StoreData>;
  const store = await readStore();
  await writeStore({
    ...store,
    courses: body.courses ?? store.courses,
    teachers: body.teachers ?? store.teachers,
    testimonials: body.testimonials ?? store.testimonials,
    articles: body.articles ?? store.articles,
    faqs: body.faqs ?? store.faqs,
  });
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { addEnquiry } from "@/lib/store";
import { contactSchema, enquirySchema } from "@/lib/validations";

const hits = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string) {
  const now = Date.now();
  const current = hits.get(ip);
  if (!current || current.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  current.count += 1;
  return current.count <= 8;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await request.json();
  if (body.website) {
    return NextResponse.json({ error: "Unable to submit this form." }, { status: 400 });
  }

  if (body.type === "contact") {
    const parsed = contactSchema.safeParse({ ...body, consent: body.consent === true });
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid form" }, { status: 400 });
    }
    const record = await addEnquiry({
      type: "contact",
      name: parsed.data.name,
      whatsapp: parsed.data.whatsapp,
      email: parsed.data.email || undefined,
      message: parsed.data.message,
    });
    return NextResponse.json({ reference: record.reference, status: "received" });
  }

  const parsed = enquirySchema.safeParse({ ...body, consent: body.consent === true });
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid form" }, { status: 400 });
  }

  const record = await addEnquiry({
    type: "trial",
    name: parsed.data.name,
    whatsapp: parsed.data.whatsapp,
    email: parsed.data.email || undefined,
    ageGroup: parsed.data.ageGroup,
    course: parsed.data.course,
    level: parsed.data.level,
    preferredLanguage: parsed.data.preferredLanguage,
    preferredTime: parsed.data.preferredTime,
    timezone: parsed.data.timezone,
    notes: parsed.data.notes,
  });

  return NextResponse.json({
    reference: record.reference,
    status: "received",
    message: "Enquiry saved. This is not a confirmed class booking.",
  });
}

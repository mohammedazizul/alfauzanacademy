import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readStore, toCsv, writeStore } from "@/lib/store";
import { enquiryStatuses, type EnquiryStatus } from "@/lib/validations";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await readStore();
  const url = new URL(request.url);
  if (url.searchParams.get("export") === "csv") {
    return new NextResponse(toCsv(store.enquiries), {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=enquiries.csv",
      },
    });
  }
  return NextResponse.json(store.enquiries);
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  if (!enquiryStatuses.includes(body.status as EnquiryStatus)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const store = await readStore();
  store.enquiries = store.enquiries.map((enquiry) =>
    enquiry.id === body.id ? { ...enquiry, status: body.status, updatedAt: new Date().toISOString() } : enquiry,
  );
  await writeStore(store);
  return NextResponse.json({ ok: true });
}

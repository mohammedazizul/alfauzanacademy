import { Suspense } from "react";
import { AdminGuard } from "@/app/admin/layout";
import { VersionCopyright } from "@/components/layout/version-copyright";
import { readStore } from "@/lib/store";

async function AdminHomeContent() {
  const store = await readStore();
  const total = store.enquiries.length;
  const fresh = store.enquiries.filter((item) => item.status === "new").length;
  const upcoming = store.enquiries.filter((item) => item.status === "trial_scheduled").length;
  const completed = store.enquiries.filter((item) => item.status === "trial_completed").length;
  const enrolled = store.enquiries.filter((item) => item.status === "enrolled").length;
  const conversion = completed + enrolled === 0 ? 0 : Math.round((enrolled / (completed + enrolled)) * 100);
  const byCourse = store.enquiries.reduce<Record<string, number>>((acc, item) => {
    const key = item.course ?? "contact";
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <AdminGuard>
      <h1 className="font-display text-4xl">Dashboard</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Total enquiries", total],
          ["New enquiries", fresh],
          ["Upcoming trial classes", upcoming],
          ["Completed trials", completed],
          ["Enrolled students", enrolled],
          ["Trial-to-enrolment conversion", `${conversion}%`],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-3xl bg-white p-5 ring-1 ring-navy/8">
            <p className="text-sm text-navy/60">{label}</p>
            <p className="mt-2 font-display text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-navy/8">
        <h2 className="font-display text-2xl">Enquiries by course</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {Object.entries(byCourse).length === 0 && <li>No enquiries yet.</li>}
          {Object.entries(byCourse).map(([course, count]) => (
            <li key={course}>
              {course}: {count}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-8 text-center text-xs text-navy/50">
        <VersionCopyright />
      </p>
    </AdminGuard>
  );
}

export default function AdminHomePage() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <AdminHomeContent />
    </Suspense>
  );
}

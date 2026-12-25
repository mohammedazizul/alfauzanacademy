import { Suspense } from "react";
import { AdminGuard } from "@/app/admin/layout";
import { EnquiryTable } from "@/components/admin/enquiry-table";
import { ExportCsvButton } from "@/components/admin/export-csv-button";
import { readStore } from "@/lib/store";

async function EnquiriesContent() {
  const store = await readStore();
  return (
    <AdminGuard>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl">Enquiries</h1>
        <ExportCsvButton />
      </div>
      <EnquiryTable initial={store.enquiries} />
    </AdminGuard>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <EnquiriesContent />
    </Suspense>
  );
}

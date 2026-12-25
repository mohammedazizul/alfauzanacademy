"use client";

import { useMemo, useState } from "react";
import type { EnquiryRecord } from "@/lib/store";
import { enquiryStatuses } from "@/lib/validations";

export function EnquiryTable({ initial }: { initial: EnquiryRecord[] }) {
  const [rows, setRows] = useState(initial);
  const [course, setCourse] = useState("all");
  const [status, setStatus] = useState("all");
  const [date, setDate] = useState("");

  const filtered = useMemo(
    () =>
      rows.filter((row) => {
        if (course !== "all" && row.course !== course) return false;
        if (status !== "all" && row.status !== status) return false;
        if (date && !row.createdAt.startsWith(date)) return false;
        return true;
      }),
    [rows, course, status, date],
  );

  async function updateStatus(id: string, next: string) {
    await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    setRows((current) => current.map((row) => (row.id === id ? { ...row, status: next as EnquiryRecord["status"] } : row)));
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-3">
        <select className="rounded-xl border px-3 py-2 text-sm" value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="all">All courses</option>
          {[...new Set(rows.map((row) => row.course).filter(Boolean))].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <select className="rounded-xl border px-3 py-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          {enquiryStatuses.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <input type="date" className="rounded-xl border px-3 py-2 text-sm" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="mt-4 overflow-x-auto rounded-3xl bg-white ring-1 ring-navy/8">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-ivory">
            <tr>
              {["Reference", "Name", "WhatsApp", "Course", "Status", "Date"].map((heading) => (
                <th key={heading} className="px-4 py-3 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className="border-t border-navy/8">
                <td className="px-4 py-3">{row.reference}</td>
                <td className="px-4 py-3">{row.name}</td>
                <td className="px-4 py-3">{row.whatsapp}</td>
                <td className="px-4 py-3">{row.course ?? row.type}</td>
                <td className="px-4 py-3">
                  <select value={row.status} onChange={(e) => updateStatus(row.id, e.target.value)} className="rounded-lg border px-2 py-1">
                    {enquiryStatuses.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3">{row.createdAt.slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

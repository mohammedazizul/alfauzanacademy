"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/messages";

const fieldClass =
  "mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm outline-none ring-teal focus:ring-2";

export function ContactForm({ dict }: { dict: Dictionary }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", whatsapp: "", email: "", message: "", consent: false, website: "" });

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.consent) {
      setStatus("error");
      return;
    }
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, type: "contact" }),
    });
    if (!response.ok) {
      setStatus("error");
      return;
    }
    window.dispatchEvent(new CustomEvent("afa:track", { detail: { event: "contact_enquiry_submitted" } }));
    setStatus("success");
  }

  if (status === "success") {
    return <p className="rounded-3xl bg-white p-6 ring-1 ring-navy/8">{dict.contact.success}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-white p-6 ring-1 ring-navy/8">
      <input className="hidden" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
      <label className="text-sm font-medium">
        {dict.contact.name}
        <input className={fieldClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </label>
      <label className="text-sm font-medium">
        {dict.contact.whatsapp}
        <input className={fieldClass} value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} required />
      </label>
      <label className="text-sm font-medium">
        {dict.contact.email}
        <input className={fieldClass} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <label className="text-sm font-medium">
        {dict.contact.message}
        <textarea className={fieldClass} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
      </label>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
        {dict.contact.consent}
      </label>
      {status === "error" && <p className="text-sm text-red-700">{dict.contact.error}</p>}
      <Button type="submit">{dict.contact.submit}</Button>
    </form>
  );
}

"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/config";
import { courses } from "@/lib/courses";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Dictionary } from "@/messages";

const fieldClass =
  "mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm outline-none ring-teal focus:ring-2";

const whatsappRegex = /^\+[1-9]\d{7,14}$/;

function subscribe() {
  return () => undefined;
}

function getBrowserTimezone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

function getServerTimezone() {
  return "";
}

export function TrialForm({
  locale,
  dict,
  initialCourse,
}: {
  locale: Locale;
  dict: Dictionary;
  initialCourse?: string;
}) {
  const browserTimezone = useSyncExternalStore(subscribe, getBrowserTimezone, getServerTimezone);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState("");
  const [timezoneOverride, setTimezoneOverride] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    email: "",
    ageGroup: "adult",
    course: courses.some((course) => course.slug === initialCourse) ? initialCourse! : courses[0].slug,
    level: "beginner",
    preferredLanguage: locale,
    preferredTime: "",
    notes: "",
    consent: false,
    website: "",
  });

  const timezone = timezoneOverride ?? browserTimezone;

  const courseName = useMemo(
    () => courses.find((course) => course.slug === form.course)?.name[locale] ?? form.course,
    [form.course, locale],
  );

  function update(key: string, value: string | boolean) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validateStep(currentStep: number) {
    if (currentStep === 0) {
      if (form.name.trim().length < 2) return dict.trial.required;
      const normalised = form.whatsapp.trim().replace(/[\s()-]/g, "");
      if (!whatsappRegex.test(normalised)) return dict.trial.invalidWhatsapp;
    }
    if (currentStep === 2 && (form.preferredTime.trim().length < 2 || timezone.trim().length < 2)) {
      return dict.trial.required;
    }
    return "";
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    window.dispatchEvent(new CustomEvent("afa:track", { detail: { event: "free_trial_form_submitted" } }));
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, timezone, type: "trial" }),
    });
    const data = await response.json();
    setSubmitting(false);
    if (!response.ok) {
      setError(data.error ?? dict.contact.error);
      return;
    }
    setReference(data.reference);
  }

  if (reference) {
    return (
      <div className="rounded-3xl bg-white p-8 ring-1 ring-navy/8">
        <h2 className="font-display text-3xl">{dict.trial.successTitle}</h2>
        <p className="mt-3 leading-7 text-navy/75">{dict.trial.successText}</p>
        <p className="mt-4 text-sm">
          {dict.trial.reference}: <strong>{reference}</strong>
        </p>
        <a
          className="mt-6 inline-flex rounded-full bg-[#128C7E] px-6 py-3 text-sm font-semibold text-white"
          href={getWhatsAppUrl({ locale, courseName, enquiryRef: reference })}
          target="_blank"
          rel="noopener noreferrer"
        >
          {dict.trial.whatsappContinue}
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-6 ring-1 ring-navy/8 md:p-8">
      <div className="mb-6 flex gap-2">
        {dict.trial.steps.map((label, index) => (
          <div key={label} className={`h-1.5 flex-1 rounded-full ${index <= step ? "bg-teal" : "bg-navy/10"}`} />
        ))}
      </div>
      <p className="text-sm text-navy/60">{dict.trial.parentNote}</p>
      <input className="hidden" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} />

      {step === 0 && (
        <div className="mt-4 grid gap-4">
          <label className="text-sm font-medium">
            {dict.trial.name}
            <input className={fieldClass} value={form.name} onChange={(e) => update("name", e.target.value)} required />
          </label>
          <label className="text-sm font-medium">
            {dict.trial.whatsapp}
            <input className={fieldClass} value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} placeholder="+8801XXXXXXXXX" required />
          </label>
          <label className="text-sm font-medium">
            {dict.trial.email}
            <input className={fieldClass} type="email" value={form.email} onChange={(e) => update("email", e.target.value)} />
          </label>
          <label className="text-sm font-medium">
            {dict.trial.ageGroup}
            <select className={fieldClass} value={form.ageGroup} onChange={(e) => update("ageGroup", e.target.value)}>
              <option value="child">{dict.trial.ages.child}</option>
              <option value="teen">{dict.trial.ages.teen}</option>
              <option value="adult">{dict.trial.ages.adult}</option>
            </select>
          </label>
        </div>
      )}

      {step === 1 && (
        <div className="mt-4 grid gap-4">
          <label className="text-sm font-medium">
            {dict.trial.course}
            <select className={fieldClass} value={form.course} onChange={(e) => update("course", e.target.value)}>
              {courses.map((course) => (
                <option key={course.slug} value={course.slug}>
                  {course.name[locale]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            {dict.trial.level}
            <select className={fieldClass} value={form.level} onChange={(e) => update("level", e.target.value)}>
              {Object.entries(dict.trial.levels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            {dict.trial.language}
            <select className={fieldClass} value={form.preferredLanguage} onChange={(e) => update("preferredLanguage", e.target.value)}>
              {Object.entries(dict.trial.languages).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="mt-4 grid gap-4">
          <label className="text-sm font-medium">
            {dict.trial.time}
            <input className={fieldClass} value={form.preferredTime} onChange={(e) => update("preferredTime", e.target.value)} />
          </label>
          <label className="text-sm font-medium">
            {dict.trial.timezone}
            <input className={fieldClass} value={timezone} onChange={(e) => setTimezoneOverride(e.target.value)} />
          </label>
          <label className="text-sm font-medium">
            {dict.trial.notes}
            <textarea className={fieldClass} rows={4} value={form.notes} onChange={(e) => update("notes", e.target.value)} />
          </label>
        </div>
      )}

      {step === 3 && (
        <div className="mt-4 space-y-3 text-sm leading-6">
          <p><strong>{dict.trial.name}:</strong> {form.name}</p>
          <p><strong>{dict.trial.whatsapp}:</strong> {form.whatsapp}</p>
          <p><strong>{dict.trial.course}:</strong> {courseName}</p>
          <label className="flex items-start gap-2">
            <input type="checkbox" checked={form.consent} onChange={(e) => update("consent", e.target.checked)} />
            <span>{dict.trial.consent}</span>
          </label>
        </div>
      )}

      {error && <p className="mt-4 text-sm text-red-700">{error}</p>}

      <div className="mt-6 flex justify-between">
        <Button type="button" variant="outline" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
          {dict.trial.back}
        </Button>
        {step < 3 ? (
          <Button
            type="button"
            onClick={() => {
              const message = validateStep(step);
              if (message) {
                setError(message);
                return;
              }
              setError("");
              if (step === 0) {
                window.dispatchEvent(new CustomEvent("afa:track", { detail: { event: "free_trial_form_started" } }));
              }
              setStep((value) => value + 1);
            }}
          >
            {dict.trial.next}
          </Button>
        ) : (
          <Button type="button" onClick={submit} disabled={submitting || !form.consent}>
            {submitting ? dict.trial.submitting : dict.trial.submit}
          </Button>
        )}
      </div>
    </div>
  );
}

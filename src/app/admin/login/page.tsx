"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { VersionCopyright } from "@/components/layout/version-copyright";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      setError("Invalid password");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl bg-white p-8">
        <h1 className="font-display text-3xl text-navy">Academy admin</h1>
        <label className="mt-6 block text-sm font-medium">
          Password
          <input
            type="password"
            className="mt-1 w-full rounded-2xl border border-navy/10 px-4 py-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        <Button className="mt-6 w-full" type="submit">
          Sign in
        </Button>
      </form>
      <p className="mt-6 text-center text-xs text-ivory/70">
        <VersionCopyright />
      </p>
    </div>
  );
}

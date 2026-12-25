import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export async function AdminGuard({ children }: { children: ReactNode }) {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-navy/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/admin" className="font-display text-xl">
            Al-Fauzan Admin
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/admin">Overview</Link>
            <Link href="/admin/enquiries">Enquiries</Link>
            <Link href="/admin/content">Content</Link>
            <form action="/api/admin/logout" method="post">
              <button type="submit">Log out</button>
            </form>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}

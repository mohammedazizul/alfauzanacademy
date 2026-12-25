import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-4xl">Page not found</h1>
      <p className="mt-3 text-navy/70">The page you requested is not available.</p>
      <Link href="/bn" className="mt-6 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white">
        Back to home
      </Link>
    </div>
  );
}

import type { ReactNode } from "react";

export function GeometricPattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <pattern id="islamic-geo" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M20 2 L38 20 L20 38 L2 20 Z M20 10 L30 20 L20 30 L10 20 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect width="160" height="160" fill="url(#islamic-geo)" />
    </svg>
  );
}

export function ArchFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] rounded-t-[8rem] border border-gold/30 bg-navy shadow-xl">
      {children}
    </div>
  );
}

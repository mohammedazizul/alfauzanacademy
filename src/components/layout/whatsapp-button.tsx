"use client";

import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/config";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton({ locale, courseName }: { locale: Locale; courseName?: string }) {
  return (
    <a
      href={getWhatsAppUrl({ locale, courseName })}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("afa:track", { detail: { event: "whatsapp_clicked" } }));
      }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

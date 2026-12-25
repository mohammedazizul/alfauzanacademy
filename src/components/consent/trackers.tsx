"use client";

import { useEffect, useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/config";
import type { Dictionary } from "@/messages";

const KEY = "afa_analytics_consent";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getConsent() {
  return localStorage.getItem(KEY);
}

function getServerConsent() {
  return "pending";
}

export function Trackers({ dict }: { dict: Dictionary }) {
  const consent = useSyncExternalStore(subscribe, getConsent, getServerConsent);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (localStorage.getItem(KEY) !== "yes") return;
      const w = window as Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
      w.gtag?.("event", detail.event);
      w.fbq?.("trackCustom", detail.event);
    };
    window.addEventListener("afa:track", handler);
    return () => window.removeEventListener("afa:track", handler);
  }, []);

  useEffect(() => {
    if (consent !== "yes") return;
    if (siteConfig.analytics.gaId) {
      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${siteConfig.analytics.gaId}`;
      script.async = true;
      document.body.appendChild(script);
      const inline = document.createElement("script");
      inline.innerHTML = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config','${siteConfig.analytics.gaId}');`;
      document.body.appendChild(inline);
    }
    if (siteConfig.analytics.metaPixelId) {
      const inline = document.createElement("script");
      inline.innerHTML = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${siteConfig.analytics.metaPixelId}');fbq('track','PageView');`;
      document.body.appendChild(inline);
    }
  }, [consent]);

  if (consent) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 z-40 mx-auto max-w-xl rounded-2xl bg-white p-4 shadow-xl ring-1 ring-navy/10 md:left-auto">
      <p className="text-sm text-navy/80">{dict.cookies.text}</p>
      <div className="mt-3 flex gap-2">
        <button
          className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white"
          onClick={() => {
            localStorage.setItem(KEY, "yes");
            emit();
          }}
        >
          {dict.cookies.accept}
        </button>
        <button
          className="rounded-full border border-navy/15 px-4 py-2 text-sm font-semibold"
          onClick={() => {
            localStorage.setItem(KEY, "no");
            emit();
          }}
        >
          {dict.cookies.decline}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";

export function CourseViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("afa:track", { detail: { event: "course_viewed", slug } }));
  }, [slug]);

  return null;
}

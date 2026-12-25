import type { Locale } from "@/lib/config";
import { bn } from "@/messages/bn";
import { en, type Dictionary } from "@/messages/en";

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = {
  bn,
  en,
};

import { z } from "zod";

const whatsappRegex = /^\+[1-9]\d{7,14}$/;

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  whatsapp: z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .refine((value) => whatsappRegex.test(value), "WhatsApp number must include a country code, e.g. +8801XXXXXXXXX"),
  email: z.union([z.literal(""), z.string().trim().email()]).optional(),
  ageGroup: z.enum(["child", "teen", "adult"]),
  course: z.string().trim().min(2).max(80),
  level: z.enum(["beginner", "elementary", "intermediate", "advanced"]),
  preferredLanguage: z.enum(["bn", "en", "ar"]),
  preferredTime: z.string().trim().min(2).max(80),
  timezone: z.string().trim().min(2).max(80),
  notes: z.string().trim().max(1000).optional(),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  whatsapp: z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .refine((value) => whatsappRegex.test(value), "WhatsApp number must include a country code"),
  email: z.union([z.literal(""), z.string().trim().email()]).optional(),
  message: z.string().trim().min(8).max(1000),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type ContactInput = z.infer<typeof contactSchema>;

export const enquiryStatuses = [
  "new",
  "contacted",
  "trial_scheduled",
  "trial_completed",
  "enrolled",
  "closed",
] as const;

export type EnquiryStatus = (typeof enquiryStatuses)[number];

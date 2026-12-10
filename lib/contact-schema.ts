import { z } from "zod";
import { BUSINESS_TYPE_VALUES } from "@/data/content";

/** Digits with an optional leading +, 7 to 15 digits (international format). */
const INTERNATIONAL_PHONE = /^\+?\d{7,15}$/;

/** Shared by the form (client) and the /api/contact route (server). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(120, "Email is too long."),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => INTERNATIONAL_PHONE.test(value.replace(/[\s()-]/g, "")),
      "Enter a valid phone number, with country code if outside India.",
    ),
  businessType: z.enum(BUSINESS_TYPE_VALUES, { error: "Please choose your business type." }),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(1000, "Please keep your message under 1000 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

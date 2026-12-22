import * as z from "zod";

const PHONE_PATTERN = /^\+?[\d\s().-]{7,20}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 characters)").max(100, "Keep your name under 100 characters"),
  email: z.string().trim().email("Enter an email address like name@example.com").max(200, "Keep your email under 200 characters"),
  phoneNumber: z.string().trim().refine(
    (value) => value === "" || PHONE_PATTERN.test(value),
    "Enter a phone number with 7 or more digits, or leave this blank",
  ),
  message: z.string().trim().min(10, "Write at least 10 characters").max(5000, "Keep your message under 5,000 characters"),
});

export type ContactValues = z.infer<typeof contactSchema>;

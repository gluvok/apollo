import * as z from "zod";

const phonePattern = /^[+\d\s().-]{7,20}$/;

export const demoSchema = z.object({
  email: z
    .string()
    .trim()
    .pipe(
      z.email({
        error: "Enter a valid email address such as name@example.com.",
      }),
    ),
  phone: z
    .string()
    .trim()
    .refine((value) => value === "" || phonePattern.test(value), {
      error: "Enter a valid phone number, or leave it blank.",
    })
    .optional(),
  query: z
    .string()
    .trim()
    .min(10, {
      error: "Tell us about your weighbridge setup (at least 10 characters).",
    })
    .max(2000, {
      error: "Keep your query under 2,000 characters.",
    }),
});

export type DemoFormValues = z.infer<typeof demoSchema>;

import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().min(1, "Please enter your email").email("Enter a valid email address").max(255),
  subject: z.string().trim().min(1, "Please enter a subject").max(150, "Subject is too long"),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000, "Message is too long"),
  // Hidden field a person leaves empty.
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

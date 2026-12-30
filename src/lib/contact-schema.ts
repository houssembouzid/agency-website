import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(150).optional(),
  service: z.string().trim().max(50),
  message: z.string().trim().min(10).max(5000),
  // honeypot — must stay empty
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

import { z } from "zod";

export const projectInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter your WhatsApp or phone number"),
  company: z.string().trim().optional(),
  service: z.string().trim().min(2, "Please select a service or course"),
  budget: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please share at least a short project brief"),
});

export type ProjectInquiryFormValues = z.infer<typeof projectInquirySchema>;

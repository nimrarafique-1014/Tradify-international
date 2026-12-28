import { z } from "zod";
import { INQUIRY_STATUSES } from "../../db/schema.js";

export const createInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(180),
  phone: z.string().trim().min(7, "Phone / WhatsApp number is required").max(40),
  company: z.string().trim().max(140).optional().or(z.literal("")),
  service: z.string().trim().min(2, "Please select a service").max(100),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  timeline: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please share brief project details").max(2000),
});

export const listInquiriesQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  status: z.enum(INQUIRY_STATUSES).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

export const updateInquirySchema = z.object({
  status: z.enum(INQUIRY_STATUSES).optional(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

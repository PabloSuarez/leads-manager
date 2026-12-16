import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);
export const contactSchema = z.object({
  kind: z.enum(["person", "company"]),
  first_name: text(100),
  last_name: text(100),
  company_name: text(200),
  email: z.union([z.literal(""), z.email().max(254)]),
  phone: text(50),
  address: text(500),
  country: text(100),
  notes: text(5000),
  tags: text(500).transform((value) => value.split(",").map((tag) => tag.trim()).filter(Boolean)),
  status: z.enum(["contact", "lead", "client"]),
  assigned_user_id: z.union([z.literal(""), z.uuid()]).transform((value) => value || null),
}).refine((value) => value.kind === "person" ? !!value.first_name : !!value.company_name);

export type ContactFormValues = {
  id?: string;
  kind: string;
  first_name: string;
  last_name: string;
  company_name: string;
  email: string;
  phone: string;
  address: string;
  country: string;
  notes: string;
  tags: string[];
  status: string;
  assigned_user_id: string | null;
};

import { z } from "zod";
import { departments, researchCategories } from "@/types/research";

export const signupSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(220),
  password: z.string().min(8).max(120),
  department: z.string().optional(),
  institution: z.string().optional()
});

export const loginSchema = z.object({
  email: z.string().email().max(220),
  password: z.string().min(1).max(120)
});

export const forgotPasswordSchema = z.object({
  email: z.string().email().max(220)
});

export const resetPasswordSchema = z.object({
  token: z.string().min(20).max(200),
  password: z.string().min(8).max(120)
});

export const researchMetadataSchema = z.object({
  title: z.string().min(4).max(240),
  authors: z.array(z.string().min(2).max(120)).min(1).max(16),
  abstract: z.string().min(20).max(5000),
  keywords: z.array(z.string().min(2).max(80)).min(1).max(16),
  publicationYear: z.coerce.number().int().min(1900).max(new Date().getFullYear() + 2),
  department: z.enum([...departments] as [string, ...string[]]),
  category: z.enum([...researchCategories] as [string, ...string[]]),
  citationFormat: z.string().max(1000).optional().nullable(),
  doi: z.string().max(160).optional().nullable(),
  license: z.string().max(120).optional().default("CC BY 4.0"),
  language: z.string().max(80).optional().default("English")
});

export const commentSchema = z.object({
  body: z.string().min(2).max(1200)
});

export const ratingSchema = z.object({
  score: z.coerce.number().int().min(1).max(5)
});

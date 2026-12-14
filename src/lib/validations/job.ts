import { z } from "zod";
import { JOB_CATEGORIES } from "@/lib/constants/categories";

const categoryIds = JOB_CATEGORIES.map((c) => c.id) as [string, ...string[]];

export const jobFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(5, "Title needs at least 5 characters")
      .max(80, "Keep the title under 80 characters"),
    description: z
      .string()
      .trim()
      .min(20, "Add a bit more detail (20+ characters)")
      .max(2000, "Description is too long"),
    categoryId: z.enum(categoryIds, { message: "Pick a category" }),
    budgetType: z.enum(["fixed", "hourly", "negotiable"]),
    budgetDollars: z.string().trim(),
    neighborhood: z
      .string()
      .trim()
      .min(2, "Neighborhood is required")
      .max(60),
    city: z.string().trim().min(2, "City is required").max(60),
    photoNote: z.string().trim().max(80).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.budgetType === "negotiable") return;
    const n = Number(data.budgetDollars);
    if (!data.budgetDollars || Number.isNaN(n) || n <= 0) {
      ctx.addIssue({
        code: "custom",
        path: ["budgetDollars"],
        message: "Enter a positive budget amount",
      });
    }
  });

export type JobFormValues = z.infer<typeof jobFormSchema>;

export const applyFormSchema = z.object({
  message: z
    .string()
    .trim()
    .min(8, "Share a short note (8+ characters)")
    .max(500, "Keep it under 500 characters"),
});

export const authFormSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(60).optional(),
  email: z.string().trim().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72),
});

export const postFormSchema = z.object({
  body: z
    .string()
    .trim()
    .min(3, "Write a little more")
    .max(1000, "Keep posts under 1000 characters"),
  imageLabel: z.string().trim().max(60).optional(),
});

import { z } from "zod";

export const educationFormSchema = z
  .object({
    institution: z.string().trim().min(2, "Nama institusi wajib diisi.").max(220),
    degree: z.string().trim().min(1, "Gelar wajib diisi.").max(160),
    major: z.string().trim().min(2, "Program studi wajib diisi.").max(160),
    startYear: z.number().int().min(1900).max(2100),
    graduationYear: z.number().int().min(1900).max(2100).nullable(),
    gpa: z.number().min(0).nullable(),
    gpaScale: z.number().positive().max(100),
    description: z.string().trim().max(4000),
    displayOrder: z.number().int().min(0).max(10000),
    isVisible: z.boolean(),
  })
  .superRefine((values, context) => {
    if (values.graduationYear !== null && values.graduationYear < values.startYear) {
      context.addIssue({
        code: "custom",
        path: ["graduationYear"],
        message: "Tahun lulus tidak boleh lebih awal daripada tahun mulai.",
      });
    }

    if (values.gpa !== null && values.gpa > values.gpaScale) {
      context.addIssue({
        code: "custom",
        path: ["gpa"],
        message: "Nilai IPK tidak boleh melebihi skala IPK.",
      });
    }
  });

export type EducationFormValues = z.infer<typeof educationFormSchema>;

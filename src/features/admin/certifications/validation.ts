import { z } from "zod";

import { CREDENTIAL_CATEGORIES } from "@/features/certifications/categories";

function isValidIsoDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

const optionalDateSchema = z
  .string()
  .refine((value) => value === "" || isValidIsoDate(value), "Enter a valid date.");

const optionalUrlSchema = z
  .string()
  .trim()
  .max(2048, "Certificate URL is too long.")
  .refine(
    (value) => value === "" || z.string().url().safeParse(value).success,
    "Enter a valid certificate URL.",
  );

export const certificationFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Certification name is required.")
      .max(220, "Certification name is too long."),

    issuer: z
      .string()
      .trim()
      .min(2, "The issuing organization is required.")
      .max(220, "The issuing organization name is too long."),

    // Keep the schema input/output type identical for zodResolver.
    // An empty select value is rejected by the enum validation.
    category: z.enum(CREDENTIAL_CATEGORIES, { error: "Pilih kategori dokumen." }),

    issueDate: optionalDateSchema,

    expirationDate: optionalDateSchema,

    credentialId: z.string().trim().max(240, "The credential ID is too long."),

    credentialUrl: optionalUrlSchema,

    displayOrder: z
      .number()
      .int("Display order must be an integer.")
      .min(0, "Display order cannot be negative.")
      .max(10000, "Display order is too large."),

    isVisible: z.boolean(),
  })
  .superRefine((values, context) => {
    if (values.issueDate && values.expirationDate && values.expirationDate < values.issueDate) {
      context.addIssue({
        code: "custom",
        path: ["expirationDate"],
        message: "The expiration date cannot be earlier than the issue date.",
      });
    }
  });

export type CertificationFormValues = z.infer<typeof certificationFormSchema>;

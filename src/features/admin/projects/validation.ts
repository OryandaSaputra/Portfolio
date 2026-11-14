import { z } from "zod";

export const PROJECT_STATUS_VALUES = ["draft", "published", "hidden"] as const;

export const CASE_STUDY_VISIBILITY_VALUES = ["public", "limited", "private"] as const;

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

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const optionalDateSchema = z
  .string()
  .refine((value) => value === "" || isValidIsoDate(value), "Masukkan tanggal yang valid.");

const optionalUrlSchema = z
  .string()
  .trim()
  .max(2048, "Tautan terlalu panjang.")
  .refine((value) => value === "" || isHttpUrl(value), "Enter a valid HTTP or HTTPS URL.");

const optionalShortText = (maximum: number) =>
  z.string().trim().max(maximum, `Maximum ${maximum} characters.`);

const optionalLongText = z.string().trim().max(20000, "Konten terlalu panjang.");

export const technologyFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama teknologi wajib diisi.")
    .max(120, "Nama teknologi terlalu panjang."),
});

export const projectFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Nama proyek wajib diisi.")
      .max(200, "Nama proyek terlalu panjang."),

    slug: z.string().trim().max(160, "Alamat singkat terlalu panjang."),

    projectType: optionalShortText(120),

    organization: optionalShortText(200),

    shortDescription: z
      .string()
      .trim()
      .min(20, "Deskripsi singkat minimal terdiri dari 20 karakter.")
      .max(500, "Deskripsi singkat terlalu panjang."),

    fullDescription: optionalLongText,

    background: optionalLongText,

    problem: optionalLongText,

    solution: optionalLongText,

    role: optionalLongText,

    keyFeaturesText: z.string().trim().max(8000, "Daftar fitur utama terlalu panjang."),

    challenges: optionalLongText,

    learning: optionalLongText,

    repositoryUrl: optionalUrlSchema,

    liveUrl: optionalUrlSchema,

    documentationUrl: optionalUrlSchema,

    startDate: optionalDateSchema,

    endDate: optionalDateSchema,

    status: z.enum(PROJECT_STATUS_VALUES),

    caseStudyVisibility: z.enum(CASE_STUDY_VISIBILITY_VALUES),

    isFeatured: z.boolean(),

    displayOrder: z
      .number()
      .int("Urutan tampilan harus berupa bilangan bulat.")
      .min(0, "Urutan tampilan tidak boleh negatif.")
      .max(10000, "Urutan tampilan terlalu besar."),
  })
  .superRefine((values, context) => {
    if (values.startDate && values.endDate && values.endDate < values.startDate) {
      context.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Tanggal selesai tidak boleh lebih awal daripada tanggal mulai.",
      });
    }
  });

export const projectTechnologyOrderSchema = z.object({
  displayOrder: z
    .number()
    .int("Urutan tampilan harus berupa bilangan bulat.")
    .min(0, "Urutan tampilan tidak boleh negatif.")
    .max(10000, "Urutan tampilan terlalu besar."),
});

export type TechnologyFormValues = z.infer<typeof technologyFormSchema>;

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

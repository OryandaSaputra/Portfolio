import { z } from "zod";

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
  .refine((value) => value === "" || isValidIsoDate(value), "Masukkan tanggal yang valid.");

const optionalUrlSchema = z
  .string()
  .trim()
  .max(2048, "Tautan sertifikat terlalu panjang.")
  .refine(
    (value) => value === "" || z.string().url().safeParse(value).success,
    "Masukkan tautan sertifikat yang valid.",
  );

export const certificationFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Nama sertifikasi wajib diisi.")
      .max(220, "Nama sertifikasi terlalu panjang."),

    issuer: z
      .string()
      .trim()
      .min(2, "Lembaga penerbit wajib diisi.")
      .max(220, "Nama lembaga penerbit terlalu panjang."),

    issueDate: optionalDateSchema,

    expirationDate: optionalDateSchema,

    credentialId: z.string().trim().max(240, "ID sertifikat terlalu panjang."),

    credentialUrl: optionalUrlSchema,

    displayOrder: z
      .number()
      .int("Urutan tampilan harus berupa bilangan bulat.")
      .min(0, "Urutan tampilan tidak boleh negatif.")
      .max(10000, "Urutan tampilan terlalu besar."),

    isVisible: z.boolean(),
  })
  .superRefine((values, context) => {
    if (values.issueDate && values.expirationDate && values.expirationDate < values.issueDate) {
      context.addIssue({
        code: "custom",
        path: ["expirationDate"],
        message: "Tanggal kedaluwarsa tidak boleh lebih awal daripada tanggal terbit.",
      });
    }
  });

export type CertificationFormValues = z.infer<typeof certificationFormSchema>;

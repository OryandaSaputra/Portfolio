import { z } from "zod";

function isValidIsoDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

export const organizationFormSchema = z
  .object({
    organization: z.string().trim().min(2, "Nama organisasi wajib diisi.").max(200),
    position: z.string().trim().min(2, "Posisi atau jabatan wajib diisi.").max(200),
    startDate: z.string().refine(isValidIsoDate, "Masukkan tanggal yang valid."),
    endDate: z
      .string()
      .refine((value) => value === "" || isValidIsoDate(value), "Masukkan tanggal yang valid."),
    isCurrent: z.boolean(),
    description: z.string().trim().max(4000),
    responsibilitiesText: z.string().max(8000),
    displayOrder: z.number().int().min(0).max(10000),
    isVisible: z.boolean(),
  })
  .superRefine((values, context) => {
    if (values.isCurrent && values.endDate !== "") {
      context.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Jabatan organisasi yang masih berlangsung tidak boleh memiliki tanggal selesai.",
      });
    }

    if (!values.isCurrent && values.endDate && values.endDate < values.startDate) {
      context.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Tanggal selesai tidak boleh lebih awal daripada tanggal mulai.",
      });
    }
  });

export type OrganizationFormValues = z.infer<typeof organizationFormSchema>;

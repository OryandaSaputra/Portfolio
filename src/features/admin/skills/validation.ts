import { z } from "zod";

export const skillCategoryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama kategori wajib diisi.")
    .max(120, "Nama kategori terlalu panjang."),

  displayOrder: z
    .number()
    .int("Urutan tampilan harus berupa bilangan bulat.")
    .min(0, "Urutan tampilan tidak boleh negatif.")
    .max(10000, "Urutan tampilan terlalu besar."),

  isVisible: z.boolean(),
});

export const skillFormSchema = z.object({
  categoryId: z.string().uuid("Pilih kategori keahlian yang valid."),

  name: z
    .string()
    .trim()
    .min(1, "Nama keahlian wajib diisi.")
    .max(160, "Nama keahlian terlalu panjang."),

  icon: z.string().trim().max(120, "Identitas ikon terlalu panjang."),

  displayOrder: z
    .number()
    .int("Urutan tampilan harus berupa bilangan bulat.")
    .min(0, "Urutan tampilan tidak boleh negatif.")
    .max(10000, "Urutan tampilan terlalu besar."),

  isVisible: z.boolean(),
});

export type SkillCategoryFormValues = z.infer<typeof skillCategoryFormSchema>;

export type SkillFormValues = z.infer<typeof skillFormSchema>;

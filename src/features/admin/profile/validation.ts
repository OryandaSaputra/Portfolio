import { z } from "zod";

export const profileFormSchema = z.object({
  fullName: z.string().trim().min(2, "Nama lengkap wajib diisi.").max(160),
  professionalTitle: z.string().trim().min(2, "Jabatan profesional wajib diisi.").max(160),
  shortIntroduction: z.string().trim().max(1200),
  about: z.string().trim().max(6000),
  location: z.string().trim().max(160),
  email: z
    .string()
    .trim()
    .min(1, "Alamat email wajib diisi.")
    .max(320)
    .email("Masukkan alamat email yang valid."),
  phone: z.string().trim().max(50),
  showPhonePublicly: z.boolean(),
  careerFocus: z.string().trim().max(200),
  heroTagline: z.string().trim().max(240),
});

export const socialLinkFormSchema = z.object({
  platform: z
    .string()
    .trim()
    .min(2, "Platform wajib diisi.")
    .max(80)
    .regex(/^[A-Za-z0-9._ -]+$/, "Nama platform mengandung karakter yang tidak didukung."),
  label: z.string().trim().min(2, "Label wajib diisi.").max(120),
  url: z.string().trim().min(1, "Tautan wajib diisi.").max(2048).url("Masukkan tautan yang valid."),
  displayOrder: z.number().int().min(0).max(10000),
  isVisible: z.boolean(),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;
export type SocialLinkFormValues = z.infer<typeof socialLinkFormSchema>;

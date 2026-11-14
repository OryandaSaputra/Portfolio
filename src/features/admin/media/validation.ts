import { z } from "zod";

import { PROJECT_IMAGE_TYPES } from "@/features/admin/media/config";

const uuidSchema = z.string().uuid();

export const uploadedBlobSchema = z.object({
  url: z.string().url().max(2048),

  pathname: z.string().min(1).max(500),

  originalFilename: z
    .string()
    .trim()
    .min(1, "Nama berkas asli wajib diisi.")
    .max(255, "Nama berkas terlalu panjang."),
});

export const mediaUploadIntentSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("profile-image"),
  }),

  z.object({
    kind: z.literal("cv"),
  }),

  z.object({
    kind: z.literal("certification-image"),
    targetId: uuidSchema,
  }),

  z.object({
    kind: z.literal("project-image"),
    targetId: uuidSchema,
  }),
]);

export const projectImageMetadataSchema = z.object({
  imageType: z.enum(PROJECT_IMAGE_TYPES),

  altText: z
    .string()
    .trim()
    .min(3, "Teks alternatif wajib diisi.")
    .max(220, "Teks alternatif terlalu panjang."),

  caption: z.string().trim().max(500, "Keterangan gambar terlalu panjang."),

  displayOrder: z
    .number()
    .int("Urutan tampilan harus berupa bilangan bulat.")
    .min(0, "Urutan tampilan tidak boleh negatif.")
    .max(10000, "Urutan tampilan terlalu besar."),
});

export const createProjectImageSchema = projectImageMetadataSchema.extend({
  projectId: uuidSchema,
  upload: uploadedBlobSchema,
});

export const updateProjectImageSchema = projectImageMetadataSchema.extend({
  imageId: uuidSchema,
});

export const mediaIdSchema = uuidSchema;

export type UploadedBlobInput = z.infer<typeof uploadedBlobSchema>;

export type MediaUploadIntent = z.infer<typeof mediaUploadIntentSchema>;

export type ProjectImageMetadataInput = z.infer<typeof projectImageMetadataSchema>;

export type CreateProjectImageInput = z.infer<typeof createProjectImageSchema>;

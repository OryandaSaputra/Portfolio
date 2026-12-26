import { z } from "zod";

export const CONTACT_PURPOSES = ["recruitment", "freelance", "collaboration", "general"] as const;

export type ContactPurpose = (typeof CONTACT_PURPOSES)[number];

export const CONTACT_PURPOSE_OPTIONS: Array<{
  value: ContactPurpose;
  label: string;
  shortTag: string;
  defaultSubject: string;
  placeholder: string;
}> = [
  {
    value: "recruitment",
    label: "Peluang Kerja (Full-Time / Magang)",
    shortTag: "Rekrutmen",
    defaultSubject: "Peluang Kerja Software Engineer",
    placeholder:
      "Ceritakan singkat posisi yang tersedia, lokasi/sistem kerja (Remote/Hybrid/Onsite), dan jadwal diskusi yang sesuai.",
  },
  {
    value: "freelance",
    label: "Proyek Aplikasi Web / Freelance",
    shortTag: "Proyek Web",
    defaultSubject: "Diskusi Pembuatan Aplikasi Web / Sistem Informasi",
    placeholder:
      "Jelaskan ringkas kebutuhan sistem, fitur utama yang diinginkan, serta perkiraan waktu pengerjaan.",
  },
  {
    value: "collaboration",
    label: "Kolaborasi & Diskusi Teknis",
    shortTag: "Kolaborasi",
    defaultSubject: "Kolaborasi Proyek / Diskusi Teknis",
    placeholder:
      "Bagikan konteks proyek, ruang lingkup kolaborasi, atau topik teknis yang ingin kita bahas bersama.",
  },
  {
    value: "general",
    label: "Pertanyaan Umum",
    shortTag: "Umum",
    defaultSubject: "Pertanyaan terkait Portofolio",
    placeholder: "Tuliskan pertanyaan atau pesan Anda secara singkat dan jelas.",
  },
];

export function getContactPurposeMeta(purpose: ContactPurpose) {
  return (
    CONTACT_PURPOSE_OPTIONS.find((item) => item.value === purpose) ?? CONTACT_PURPOSE_OPTIONS[0]
  );
}

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(100, "Nama maksimal 100 karakter."),
  organization: z
    .string()
    .trim()
    .max(100, "Nama perusahaan atau instansi maksimal 100 karakter.")
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .max(320, "Alamat email terlalu panjang.")
    .toLowerCase()
    .pipe(z.email("Masukkan alamat email yang valid.")),
  purpose: z.enum(CONTACT_PURPOSES, {
    error: "Pilih tujuan pesan yang valid.",
  }),
  subject: z
    .string()
    .trim()
    .min(3, "Subjek minimal 3 karakter.")
    .max(180, "Subjek maksimal 180 karakter."),
  message: z
    .string()
    .trim()
    .min(15, "Pesan minimal 15 karakter agar konteks diskusi jelas.")
    .max(3000, "Pesan maksimal 3.000 karakter."),
  website: z.string().trim().max(200).optional().default(""),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export function formatContactSenderName(name: string, organization?: string): string {
  const cleanName = name.trim();
  const cleanOrg = organization?.trim() ?? "";

  if (!cleanOrg) {
    return cleanName.slice(0, 160);
  }

  return `${cleanName} (${cleanOrg})`.slice(0, 160);
}

export function formatContactStoredSubject(purpose: ContactPurpose, subject: string): string {
  const meta = getContactPurposeMeta(purpose);
  const cleanSubject = subject.trim();
  const prefix = `[${meta.shortTag}] `;

  if (cleanSubject.toLowerCase().startsWith(prefix.toLowerCase())) {
    return cleanSubject.slice(0, 220);
  }

  return `${prefix}${cleanSubject}`.slice(0, 220);
}

export function buildGuidedMessagePreview(input: {
  recipientName: string;
  name: string;
  organization: string;
  email: string;
  purpose: ContactPurpose;
  subject: string;
  message: string;
}): string {
  const meta = getContactPurposeMeta(input.purpose);
  const senderLabel = input.name.trim() || "Nama Anda";
  const orgLabel = input.organization.trim();
  const senderLine = orgLabel ? `${senderLabel} — ${orgLabel}` : senderLabel;
  const emailLabel = input.email.trim() || "email@anda.com";
  const subjectLabel = input.subject.trim() || meta.defaultSubject;
  const messageBody =
    input.message.trim() || "Ingin berdiskusi lebih lanjut mengenai peluang kerja atau proyek web.";

  return [
    `Halo ${input.recipientName},`,
    "",
    `Saya ingin menghubungi Anda terkait: ${meta.label}`,
    `- Pengirim : ${senderLine}`,
    `- Email    : ${emailLabel}`,
    `- Subjek   : ${subjectLabel}`,
    "",
    "Ringkasan Pesan:",
    messageBody,
    "",
    "Terima kasih.",
  ].join("\n");
}

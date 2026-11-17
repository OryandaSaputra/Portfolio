export const CREDENTIAL_CATEGORIES = ["sertifikat", "sertifikasi"] as const;

export type CredentialCategory = (typeof CREDENTIAL_CATEGORIES)[number];

export function isCredentialCategory(value: unknown): value is CredentialCategory {
  return (
    typeof value === "string" &&
    (CREDENTIAL_CATEGORIES as readonly string[]).includes(value)
  );
}

export const CREDENTIAL_CATEGORY_LABELS: Record<CredentialCategory, string> = {
  sertifikat: "Sertifikat",
  sertifikasi: "Sertifikasi",
};

export const CREDENTIAL_CATEGORY_DESCRIPTIONS: Record<CredentialCategory, string> = {
  sertifikat: "Dokumen bukti penyelesaian pelatihan, kursus, seminar, atau partisipasi kegiatan.",
  sertifikasi: "Pengakuan kompetensi atau kualifikasi profesional yang diterbitkan lembaga berwenang.",
};
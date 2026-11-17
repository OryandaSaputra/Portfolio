ALTER TABLE "projects"
ADD COLUMN "project_category" varchar(30);
--> statement-breakpoint
ALTER TABLE "projects"
ADD CONSTRAINT "projects_project_category_check"
CHECK (
  "projects"."project_category" IS NULL
  OR "projects"."project_category" IN ('magang', 'akademik', 'pribadi', 'freelance')
);
--> statement-breakpoint
ALTER TABLE "certifications"
ADD COLUMN "category" varchar(20) DEFAULT 'sertifikasi' NOT NULL;
--> statement-breakpoint
ALTER TABLE "certifications"
ADD CONSTRAINT "certifications_category_check"
CHECK ("certifications"."category" IN ('sertifikat', 'sertifikasi'));
--> statement-breakpoint
UPDATE "projects"
SET "project_category" = 'magang'
WHERE "project_category" IS NULL
  AND COALESCE("role", '') ILIKE '%intern%';
--> statement-breakpoint
ALTER TABLE "site_settings"
ALTER COLUMN "default_language" SET DEFAULT 'id';
--> statement-breakpoint
UPDATE "site_settings"
SET
  "default_language" = 'id',
  "default_seo_title" = CASE
    WHEN "default_seo_title" IS NULL OR "default_seo_title" ILIKE '%portfolio%'
      THEN 'Oryanda Saputra | Portofolio Profesional'
    ELSE "default_seo_title"
  END,
  "default_seo_description" = CASE
    WHEN "default_seo_description" IS NULL
      OR "default_seo_description" ILIKE '%portfolio%'
      OR "default_seo_description" ILIKE 'Explore Oryanda Saputra%'
      THEN 'Jelajahi pengalaman, keahlian teknis, pendidikan, sertifikat, sertifikasi, dan proyek pilihan Oryanda Saputra.'
    ELSE "default_seo_description"
  END,
  "landing_content" = jsonb_set(
    COALESCE("landing_content", '{}'::jsonb),
    '{certifications}',
    CASE
      WHEN jsonb_typeof("landing_content" -> 'certifications') = 'object'
        THEN "landing_content" -> 'certifications'
      ELSE '{}'::jsonb
    END || jsonb_build_object(
        'eyebrow', 'Dokumen dan Kredensial',
        'index', '06 / KREDENSIAL',
        'title', 'Sertifikat dan Sertifikasi',
        'description', 'Kumpulan sertifikat pelatihan, kursus, dan partisipasi serta sertifikasi kompetensi profesional.'
      ),
    true
  )
WHERE "id" = 1;

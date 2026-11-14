ALTER TABLE "site_settings"
ADD COLUMN "landing_content" jsonb DEFAULT '{}'::jsonb NOT NULL;

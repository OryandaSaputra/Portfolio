import { z } from "zod";

const POSTGRES_PROTOCOLS = new Set(["postgres:", "postgresql:"]);
const HTTP_PROTOCOLS = new Set(["http:", "https:"]);
const MINIMUM_AUTH_SECRET_BYTES = 32;

function createPostgresUrlSchema(name: "DATABASE_URL" | "DATABASE_URL_DIRECT") {
  return z
    .string()
    .trim()
    .min(1, `${name} is not configured.`)
    .superRefine((value, ctx) => {
      let parsedUrl: URL;

      try {
        parsedUrl = new URL(value);
      } catch {
        ctx.addIssue({
          code: "custom",
          message: `${name} must be a valid PostgreSQL connection URL.`,
        });
        return;
      }

      if (!POSTGRES_PROTOCOLS.has(parsedUrl.protocol)) {
        ctx.addIssue({
          code: "custom",
          message: `${name} must use the postgres:// or postgresql:// protocol.`,
        });
      }
    });
}

const databaseUrlSchema = createPostgresUrlSchema("DATABASE_URL");
const directDatabaseUrlSchema = createPostgresUrlSchema("DATABASE_URL_DIRECT");

const authSessionSecretSchema = z
  .string()
  .trim()
  .min(1, "AUTH_SESSION_SECRET is not configured.")
  .refine((value) => Buffer.byteLength(value, "utf8") >= MINIMUM_AUTH_SECRET_BYTES, {
    message: `AUTH_SESSION_SECRET must contain at least ${MINIMUM_AUTH_SECRET_BYTES} bytes.`,
  });

const blobReadWriteTokenSchema = z
  .string()
  .trim()
  .min(1, "BLOB_READ_WRITE_TOKEN is not configured.");

const siteUrlSchema = z
  .string()
  .trim()
  .min(1, "NEXT_PUBLIC_SITE_URL is not configured.")
  .superRefine((value, ctx) => {
    let parsedUrl: URL;

    try {
      parsedUrl = new URL(value);
    } catch {
      ctx.addIssue({
        code: "custom",
        message: "NEXT_PUBLIC_SITE_URL must be a valid http:// or https:// URL.",
      });
      return;
    }

    if (!HTTP_PROTOCOLS.has(parsedUrl.protocol)) {
      ctx.addIssue({
        code: "custom",
        message: "NEXT_PUBLIC_SITE_URL must use the http:// or https:// protocol.",
      });
    }
  });

function parseEnvValue(schema: z.ZodType<string>, rawValue: string | undefined): string {
  const result = schema.safeParse(rawValue ?? "");

  if (!result.success) {
    const message = result.error.issues[0]?.message ?? "Invalid environment configuration.";

    throw new Error(message);
  }

  return result.data;
}

export function getDatabaseUrl(): string {
  return parseEnvValue(databaseUrlSchema, process.env.DATABASE_URL);
}

export function getDirectDatabaseUrl(): string {
  return parseEnvValue(directDatabaseUrlSchema, process.env.DATABASE_URL_DIRECT);
}

export function getAuthSessionSecret(): string {
  return parseEnvValue(authSessionSecretSchema, process.env.AUTH_SESSION_SECRET);
}

export function getBlobReadWriteToken(): string {
  return parseEnvValue(blobReadWriteTokenSchema, process.env.BLOB_READ_WRITE_TOKEN);
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) {
    return "http://localhost:3000";
  }

  return parseEnvValue(siteUrlSchema, raw).replace(/\/+$/, "");
}

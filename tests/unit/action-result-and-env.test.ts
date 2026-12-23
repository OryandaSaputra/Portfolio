import { afterEach, describe, expect, it } from "vitest";
import { z } from "zod";

import {
  actionFail,
  actionFailFromZod,
  actionOk,
  actionOkData,
  formatZodFieldErrors,
} from "@/server/action-result";
import {
  getAuthSessionSecret,
  getBlobReadWriteToken,
  getDatabaseUrl,
  getDirectDatabaseUrl,
  getSiteUrl,
} from "@/server/env";

const ORIGINAL_ENV = { ...process.env };

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
});

describe("action-result helpers", () => {
  it("builds typed success and failure payloads", () => {
    expect(actionOk()).toEqual({ ok: true });
    expect(actionOk("Tersimpan")).toEqual({ ok: true, message: "Tersimpan" });
    expect(actionOkData({ id: "proj-1" }, "Berhasil")).toEqual({
      ok: true,
      data: { id: "proj-1" },
      message: "Berhasil",
    });
    expect(actionFail("NOT_FOUND", "Data tidak ditemukan.")).toEqual({
      ok: false,
      code: "NOT_FOUND",
      message: "Data tidak ditemukan.",
    });
  });

  it("formats nested Zod v4 issues into fieldErrors map", () => {
    const schema = z.object({
      title: z.string().min(3, "Judul minimal 3 karakter."),
      hero: z.object({
        cta: z.string().min(1, "Label CTA wajib diisi."),
      }),
    });

    const parsed = schema.safeParse({ title: "Hi", hero: { cta: "" } });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(formatZodFieldErrors(parsed.error)).toEqual({
        title: ["Judul minimal 3 karakter."],
        "hero.cta": ["Label CTA wajib diisi."],
      });

      expect(actionFailFromZod(parsed.error)).toEqual({
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Judul minimal 3 karakter.",
        fieldErrors: {
          title: ["Judul minimal 3 karakter."],
          "hero.cta": ["Label CTA wajib diisi."],
        },
      });
    }
  });
});

describe("centralized environment validation", () => {
  it("validates postgres URLs and rejects invalid protocols", () => {
    process.env.DATABASE_URL = "postgresql://user:pass@ep-demo.neon.tech/neondb?sslmode=require";
    process.env.DATABASE_URL_DIRECT = "postgres://user:pass@ep-demo.neon.tech/neondb";

    expect(getDatabaseUrl()).toContain("postgresql://");
    expect(getDirectDatabaseUrl()).toContain("postgres://");

    process.env.DATABASE_URL = "https://example.com";
    expect(() => getDatabaseUrl()).toThrow(/postgres:\/\/ or postgresql:\/\//);
  });

  it("enforces minimum 32 bytes for AUTH_SESSION_SECRET", () => {
    process.env.AUTH_SESSION_SECRET = "too-short-secret";
    expect(() => getAuthSessionSecret()).toThrow(/at least 32 bytes/);

    process.env.AUTH_SESSION_SECRET = "a".repeat(48);
    expect(getAuthSessionSecret()).toHaveLength(48);
  });

  it("requires BLOB_READ_WRITE_TOKEN and normalizes NEXT_PUBLIC_SITE_URL", () => {
    delete process.env.BLOB_READ_WRITE_TOKEN;
    expect(() => getBlobReadWriteToken()).toThrow(/BLOB_READ_WRITE_TOKEN is not configured/);

    process.env.BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_test_token";
    expect(getBlobReadWriteToken()).toBe("vercel_blob_rw_test_token");

    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getSiteUrl()).toBe("http://localhost:3000");

    process.env.NEXT_PUBLIC_SITE_URL = "https://www.oryanda.my.id///";
    expect(getSiteUrl()).toBe("https://www.oryanda.my.id");

    process.env.NEXT_PUBLIC_SITE_URL = "ftp://oryanda.my.id";
    expect(() => getSiteUrl()).toThrow(/http:\/\/ or https:\/\//);
  });
});

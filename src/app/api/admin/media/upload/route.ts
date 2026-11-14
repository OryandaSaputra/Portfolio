
import { issueSignedToken } from "@vercel/blob";
import {
  handleUploadPresigned,
  type HandleUploadPresignedBody,
} from "@vercel/blob/client";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import {
  getMediaUploadRules,
  getUploadPathPrefix,
} from "@/features/admin/media/config";
import {
  mediaUploadIntentSchema,
  type MediaUploadIntent,
} from "@/features/admin/media/validation";
import { requireAdmin } from "@/server/auth/guards";
import { db } from "@/server/db/client";
import { certifications, profiles, projects } from "@/server/db/schema";

export const runtime = "nodejs";

function parseClientPayload(
  clientPayload: string | null | undefined,
): MediaUploadIntent {
  if (!clientPayload) {
    throw new Error("Tujuan pengunggahan tidak ditemukan.");
  }

  let raw: unknown;

  try {
    raw = JSON.parse(clientPayload);
  } catch {
    throw new Error("Tujuan pengunggahan tidak valid.");
  }

  const parsed = mediaUploadIntentSchema.safeParse(raw);

  if (!parsed.success) {
    throw new Error("Tujuan pengunggahan tidak valid.");
  }

  return parsed.data;
}

async function assertTargetExists(
  intent: MediaUploadIntent,
): Promise<void> {
  if (intent.kind === "profile-image" || intent.kind === "cv") {
    const [profile] = await db
      .select({
        id: profiles.id,
      })
      .from(profiles)
      .limit(1);

    if (!profile) {
      throw new Error(
        "Profil harus tersedia sebelum media dapat diunggah.",
      );
    }

    return;
  }

  if (intent.kind === "certification-image") {
    const [certification] = await db
      .select({
        id: certifications.id,
      })
      .from(certifications)
      .where(eq(certifications.id, intent.targetId))
      .limit(1);

    if (!certification) {
      throw new Error("Data sertifikasi tidak ditemukan.");
    }

    return;
  }

  const [project] = await db
    .select({
      id: projects.id,
    })
    .from(projects)
    .where(eq(projects.id, intent.targetId))
    .limit(1);

  if (!project) {
    throw new Error("Data proyek tidak ditemukan.");
  }
}

function assertSafePathname(
  pathname: string,
  intent: MediaUploadIntent,
): void {
  const targetId = "targetId" in intent ? intent.targetId : undefined;

  const prefix = getUploadPathPrefix(intent.kind, targetId);

  if (
    !pathname.startsWith(prefix) ||
    pathname.includes("..") ||
    pathname.length > 500 ||
    !/^[a-zA-Z0-9/_\-.]+$/.test(pathname)
  ) {
    throw new Error("Lokasi penyimpanan berkas tidak valid.");
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as HandleUploadPresignedBody;

    const response = await handleUploadPresigned({
      body,
      request,

      getSignedToken: async (pathname, clientPayload) => {
        // Pastikan hanya administrator yang dapat meminta URL upload.
        await requireAdmin();

        // Validasi tujuan pengunggahan.
        const intent = parseClientPayload(clientPayload);

        // Pastikan data tujuan benar-benar tersedia di database.
        await assertTargetExists(intent);

        // Pastikan file hanya dapat disimpan pada folder yang diizinkan.
        assertSafePathname(pathname, intent);

        const rules = getMediaUploadRules(intent.kind);
        const allowedContentTypes = [...rules.allowedContentTypes];

        // URL upload berlaku selama 15 menit.
        const validUntil = Date.now() + 15 * 60 * 1000;

        // Buat signed token menggunakan autentikasi OIDC Vercel.
        const token = await issueSignedToken({
          pathname,
          operations: ["put"],
          allowedContentTypes,
          maximumSizeInBytes: rules.maximumSizeInBytes,
          validUntil,
        });

        return {
          token,

          // Batasan diterapkan pada URL upload yang diberikan kepada browser.
          urlOptions: {
            allowedContentTypes,
            maximumSizeInBytes: rules.maximumSizeInBytes,
            validUntil,
            addRandomSuffix: true,
            allowOverwrite: false,
            cacheControlMaxAge: 31_536_000,
          },
        };
      },

      onUploadCompleted: async () => {
        /*
         * Pendaftaran media tetap dilakukan melalui Server Action
         * setelah uploadPresigned() berhasil.
         *
         * Tidak ada perubahan database pada callback ini.
         */
      },
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error(
      "Otorisasi pengunggahan media gagal.",
      error,
    );

    return NextResponse.json(
      {
        error: "Otorisasi pengunggahan gagal.",
      },
      {
        status: 400,
      },
    );
  }
}

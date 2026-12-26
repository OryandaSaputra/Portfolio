import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import {
  contactSubmissionSchema,
  formatContactSenderName,
  formatContactStoredSubject,
} from "@/features/public/contact/validation";
import { formatZodFieldErrors } from "@/server/action-result";
import { getClientIp } from "@/server/auth/rate-limit";
import {
  checkAndConsumeContactIpRateLimit,
  checkContactEmailFloodLimit,
} from "@/server/contact/rate-limit";
import { db } from "@/server/db/client";
import { contactMessages, siteSettings } from "@/server/db/schema";
import { sendTelegramContactNotification } from "@/server/notifications/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
} as const;

export async function POST(request: Request): Promise<NextResponse> {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Format permintaan tidak valid.",
      },
      {
        status: 400,
        headers: NO_STORE_HEADERS,
      },
    );
  }

  const parsed = contactSubmissionSchema.safeParse(rawBody);

  if (!parsed.success) {
    const fieldErrors = formatZodFieldErrors(parsed.error);
    const firstMessage =
      parsed.error.issues[0]?.message ?? "Periksa kembali data formulir yang Anda isi.";

    return NextResponse.json(
      {
        ok: false,
        message: firstMessage,
        fieldErrors,
      },
      {
        status: 400,
        headers: NO_STORE_HEADERS,
      },
    );
  }

  const data = parsed.data;

  // Honeypot anti-bot: kembalikan respons sukses palsu tanpa menyimpan atau mengirim notifikasi.
  if (data.website.length > 0) {
    return NextResponse.json(
      {
        ok: true,
        message: "Terima kasih, pesan Anda telah diterima.",
      },
      {
        status: 200,
        headers: NO_STORE_HEADERS,
      },
    );
  }

  const clientIp = getClientIp(request.headers);
  const ipLimit = checkAndConsumeContactIpRateLimit(clientIp);

  if (!ipLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Terlalu banyak percobaan pengiriman dari jaringan ini. Silakan tunggu beberapa menit lalu coba lagi.",
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(ipLimit.retryAfterSeconds),
        },
      },
    );
  }

  try {
    const [settingsRow] = await db
      .select({
        contactFormEnabled: siteSettings.contactFormEnabled,
      })
      .from(siteSettings)
      .where(eq(siteSettings.id, 1))
      .limit(1);

    if (settingsRow && !settingsRow.contactFormEnabled) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Formulir pesan sedang dinonaktifkan sementara. Silakan hubungi saya langsung melalui email.",
        },
        {
          status: 503,
          headers: NO_STORE_HEADERS,
        },
      );
    }

    const emailLimit = await checkContactEmailFloodLimit(data.email);

    if (!emailLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Anda baru saja mengirim beberapa pesan berturut-turut. Mohon tunggu sebentar sebelum mengirim pesan baru.",
        },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            "Retry-After": String(emailLimit.retryAfterSeconds),
          },
        },
      );
    }

    const storedName = formatContactSenderName(data.name, data.organization);
    const storedSubject = formatContactStoredSubject(data.purpose, data.subject);

    const [created] = await db
      .insert(contactMessages)
      .values({
        name: storedName,
        email: data.email,
        subject: storedSubject,
        message: data.message,
        status: "unread",
      })
      .returning({
        id: contactMessages.id,
      });

    if (!created) {
      return NextResponse.json(
        {
          ok: false,
          message: "Pesan gagal disimpan. Silakan coba lagi atau kirim email langsung.",
        },
        {
          status: 500,
          headers: NO_STORE_HEADERS,
        },
      );
    }

    revalidatePath("/admin/messages");
    revalidatePath("/admin/dashboard");

    // Notifikasi Telegram bersifat best-effort: kegagalan jaringan eksternal tidak menggagalkan penyimpanan pesan.
    await sendTelegramContactNotification({
      id: created.id,
      name: storedName,
      email: data.email,
      subject: storedSubject,
      message: data.message,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Pesan berhasil dikirim! Saya akan meninjau dan membalas melalui email sesegera mungkin.",
      },
      {
        status: 201,
        headers: NO_STORE_HEADERS,
      },
    );
  } catch (error) {
    console.error("Failed to process contact submission.", error);

    return NextResponse.json(
      {
        ok: false,
        message:
          "Terjadi kendala pada server saat mengirim pesan. Silakan coba lagi atau gunakan tautan email.",
      },
      {
        status: 500,
        headers: NO_STORE_HEADERS,
      },
    );
  }
}

import "server-only";

import { getSiteUrl } from "@/server/env";

export type TelegramContactNotificationPayload = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type TelegramNotificationResult =
  { sent: true } | { sent: false; reason: "not_configured" | "request_failed" };

export function escapeTelegramHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function formatTelegramContactMessage(
  payload: TelegramContactNotificationPayload,
  siteUrl = getSiteUrl(),
): string {
  const inboxUrl = `${siteUrl.replace(/\/+$/, "")}/admin/messages`;
  const trimmedMessage =
    payload.message.length > 900 ? `${payload.message.slice(0, 900)}...` : payload.message;

  return [
    "<b>Pesan Baru — Portofolio Oryanda</b>",
    "",
    `<b>Pengirim:</b> ${escapeTelegramHtml(payload.name)}`,
    `<b>Email:</b> ${escapeTelegramHtml(payload.email)}`,
    `<b>Subjek:</b> ${escapeTelegramHtml(payload.subject)}`,
    "",
    "<b>Isi Pesan:</b>",
    escapeTelegramHtml(trimmedMessage),
    "",
    `<a href="${escapeTelegramHtml(inboxUrl)}">Buka Kotak Masuk Admin</a>`,
  ].join("\n");
}

export async function sendTelegramContactNotification(
  payload: TelegramContactNotificationPayload,
): Promise<TelegramNotificationResult> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return {
      sent: false,
      reason: "not_configured",
    };
  }

  const endpoint = `https://api.telegram.org/bot${botToken}/sendMessage`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatTelegramContactMessage(payload),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error("Telegram notification request returned non-OK status.", {
        status: response.status,
      });

      return {
        sent: false,
        reason: "request_failed",
      };
    }

    return { sent: true };
  } catch (error) {
    console.error("Failed to dispatch Telegram contact notification.", error);

    return {
      sent: false,
      reason: "request_failed",
    };
  }
}

"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { AdminMutationResult } from "@/features/admin/content/types";
import type { AdminMessageStatus } from "@/features/admin/messages/queries";
import { requireAdmin } from "@/server/auth/guards";
import { db } from "@/server/db/client";
import { contactMessages } from "@/server/db/schema";

const messageStatusSchema = z.enum(["unread", "read", "archived"]);

function revalidateMessagePaths() {
  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
}

export async function updateMessageStatusAction(
  id: string,
  nextStatus: AdminMessageStatus,
): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "ID pesan tidak valid.",
    };
  }

  const parsedStatus = messageStatusSchema.safeParse(nextStatus);

  if (!parsedStatus.success) {
    return {
      ok: false,
      message: "Status pesan tidak valid.",
    };
  }

  const now = new Date();
  const status = parsedStatus.data;

  try {
    const updated = await db
      .update(contactMessages)
      .set({
        status,
        readAt: status === "unread" ? null : now,
        archivedAt: status === "archived" ? now : null,
        updatedAt: now,
      })
      .where(eq(contactMessages.id, id))
      .returning({ id: contactMessages.id });

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Pesan tidak ditemukan.",
      };
    }

    revalidateMessagePaths();

    const successLabels: Record<AdminMessageStatus, string> = {
      unread: "Pesan ditandai sebagai belum dibaca.",
      read: "Pesan ditandai sebagai sudah dibaca.",
      archived: "Pesan berhasil diarsipkan.",
    };

    return {
      ok: true,
      message: successLabels[status],
    };
  } catch (error) {
    console.error("Failed to update contact message status.", error);

    return {
      ok: false,
      message: "Gagal memperbarui status pesan. Silakan coba lagi.",
    };
  }
}

export async function deleteMessageAction(id: string): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "ID pesan tidak valid.",
    };
  }

  try {
    const deleted = await db
      .delete(contactMessages)
      .where(eq(contactMessages.id, id))
      .returning({ id: contactMessages.id });

    if (deleted.length === 0) {
      return {
        ok: false,
        message: "Pesan tidak ditemukan.",
      };
    }

    revalidateMessagePaths();

    return {
      ok: true,
      message: "Pesan berhasil dihapus.",
    };
  } catch (error) {
    console.error("Failed to delete contact message.", error);

    return {
      ok: false,
      message: "Gagal menghapus pesan. Silakan coba lagi.",
    };
  }
}

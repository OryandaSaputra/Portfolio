"use client";

import { Archive, CheckCheck, LoaderCircle, Mail, MailOpen, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { DeleteRecordButton } from "@/features/admin/components/delete-record-button";
import { deleteMessageAction, updateMessageStatusAction } from "@/features/admin/messages/actions";
import type { AdminMessageStatus } from "@/features/admin/messages/queries";
import { notifyError, notifySuccess } from "@/lib/alerts";

type MessageActionsProps = {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  status: AdminMessageStatus;
};

export function MessageActions({
  id,
  senderName,
  senderEmail,
  subject,
  status,
}: MessageActionsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingTarget, setPendingTarget] = useState<AdminMessageStatus | null>(null);

  const replyHref = `mailto:${encodeURIComponent(senderEmail)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const deleteAction = deleteMessageAction.bind(null, id);

  function handleStatusChange(nextStatus: AdminMessageStatus) {
    if (isPending) return;
    setPendingTarget(nextStatus);

    startTransition(async () => {
      try {
        const result = await updateMessageStatusAction(id, nextStatus);

        if (!result.ok) {
          notifyError("Gagal memperbarui pesan", result.message);
          return;
        }

        notifySuccess("Status pesan diperbarui", result.message);
        router.refresh();
      } catch {
        notifyError(
          "Gagal memperbarui pesan",
          "Terjadi kendala saat menghubungi server. Silakan coba lagi.",
        );
      } finally {
        setPendingTarget(null);
      }
    });
  }

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2">
      <Button asChild size="sm" variant="outline">
        <a href={replyHref} title={`Balas pesan dari ${senderName} lewat aplikasi email.`}>
          <Mail className="size-4" aria-hidden="true" />
          Balas Email
        </a>
      </Button>

      {status === "unread" ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleStatusChange("read")}
        >
          {isPending && pendingTarget === "read" ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <CheckCheck className="size-4" aria-hidden="true" />
          )}
          Tandai Dibaca
        </Button>
      ) : (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleStatusChange("unread")}
        >
          {isPending && pendingTarget === "unread" ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <MailOpen className="size-4" aria-hidden="true" />
          )}
          Belum Dibaca
        </Button>
      )}

      {status !== "archived" ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleStatusChange("archived")}
        >
          {isPending && pendingTarget === "archived" ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Archive className="size-4" aria-hidden="true" />
          )}
          Arsipkan
        </Button>
      ) : (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleStatusChange("read")}
        >
          {isPending && pendingTarget === "read" ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <RotateCcw className="size-4" aria-hidden="true" />
          )}
          Pulihkan
        </Button>
      )}

      <DeleteRecordButton
        itemLabel={`pesan "${subject}" dari ${senderName}`}
        action={deleteAction}
      />
    </div>
  );
}

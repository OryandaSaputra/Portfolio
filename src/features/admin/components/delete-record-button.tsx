"use client";

import { LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import type { AdminMutationResult } from "@/features/admin/content/types";
import { confirmDestructiveAction, notifyError, notifySuccess } from "@/lib/alerts";

type DeleteRecordButtonProps = {
  itemLabel: string;
  action: () => Promise<AdminMutationResult>;
};

export function DeleteRecordButton({ itemLabel, action }: DeleteRecordButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);

  async function handleDelete() {
    if (isPending || confirming) return;
    setConfirming(true);

    try {
      const confirmed = await confirmDestructiveAction({
        title: "Hapus data ini?",
        text: `“${itemLabel}” akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`,
        confirmText: "Ya, Hapus Data",
        cancelText: "Batal",
      });

      if (!confirmed) return;

      startTransition(async () => {
        try {
          const result = await action();
          if (!result.ok) {
            notifyError("Gagal menghapus data", result.message);
            return;
          }

          notifySuccess("Data berhasil dihapus", result.message);
          router.refresh();
        } catch {
          notifyError(
            "Gagal menghapus data",
            "Terjadi kendala saat menghubungi server. Silakan coba lagi.",
          );
        }
      });
    } finally {
      setConfirming(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleDelete}
      disabled={isPending || confirming}
      className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
      title={`Hapus ${itemLabel}. Anda akan diminta konfirmasi sebelum data dihapus.`}
      aria-label={`Hapus ${itemLabel}`}
    >
      {isPending || confirming ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 className="size-4" aria-hidden="true" />
      )}
      {isPending ? "Menghapus..." : confirming ? "Menunggu konfirmasi..." : "Hapus"}
    </Button>
  );
}

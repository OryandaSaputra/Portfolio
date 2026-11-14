"use client";

import { LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { confirmDestructiveAction, notifyError, notifySuccess } from "@/lib/alerts";
import type { AdminMutationResult } from "@/features/admin/content/types";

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
        text: `Data “${itemLabel}” akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`,
        confirmText: "Ya, hapus data",
      });

      if (!confirmed) return;

      startTransition(async () => {
        try {
          const result = await action();
          if (!result.ok) {
            notifyError("Data gagal dihapus", result.message);
            return;
          }

          notifySuccess("Data berhasil dihapus", result.message);
          router.refresh();
        } catch {
          notifyError(
            "Data gagal dihapus",
            "Terjadi kendala saat menghubungi server. Coba kembali.",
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
      title={`Hapus data ${itemLabel}. Sistem akan meminta konfirmasi sebelum menghapusnya.`}
      aria-label={`Hapus data ${itemLabel}`}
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

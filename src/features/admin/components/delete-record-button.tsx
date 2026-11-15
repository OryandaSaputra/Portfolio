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
        title: "Delete this record?",
        text: `“${itemLabel}” will be permanently deleted. This action cannot be undone.`,
        confirmText: "Yes, Delete Record",
      });

      if (!confirmed) return;

      startTransition(async () => {
        try {
          const result = await action();
          if (!result.ok) {
            notifyError("Failed to delete record", result.message);
            return;
          }

          notifySuccess("Record deleted successfully", result.message);
          router.refresh();
        } catch {
          notifyError(
            "Failed to delete record",
            "A problem occurred while contacting the server. Please try again.",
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
      title={`Delete ${itemLabel}. You will be asked to confirm before it is removed.`}
      aria-label={`Delete ${itemLabel}`}
    >
      {isPending || confirming ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 className="size-4" aria-hidden="true" />
      )}
      {isPending ? "Deleting..." : confirming ? "Waiting for confirmation..." : "Delete"}
    </Button>
  );
}

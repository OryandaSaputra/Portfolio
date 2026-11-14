"use client";

import { uploadPresigned } from "@vercel/blob/client";
import Image from "next/image";
import { FileText, ImageIcon, LoaderCircle, Trash2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { confirmDestructiveAction, notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { getMediaUploadRules, formatFileSize } from "@/features/admin/media/config";
import { buildMediaUploadPath } from "@/features/admin/media/client";
import {
  registerCertificationImageAction,
  registerCvAction,
  registerProfileImageAction,
  removeCertificationImageAction,
  removeCvAction,
  removeProfileImageAction,
} from "@/features/admin/media/actions";
import type { MediaUploadIntent, UploadedBlobInput } from "@/features/admin/media/validation";

type SingleMediaKind = "profile-image" | "cv" | "certification-image";

type CurrentMedia = {
  id: string;
  storageKey: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
};

type SingleMediaManagerProps = {
  kind: SingleMediaKind;
  title: string;
  description: string;
  current: CurrentMedia | null;
  targetId?: string;
};

export function SingleMediaManager({
  kind,
  title,
  description,
  current,
  targetId,
}: SingleMediaManagerProps) {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [progress, setProgress] = useState(0);

  const [isPending, startTransition] = useTransition();

  const rules = getMediaUploadRules(kind);

  function buildIntent(): MediaUploadIntent {
    if (kind === "certification-image") {
      if (!targetId) {
        throw new Error("Data sertifikasi tujuan tidak ditemukan.");
      }

      return {
        kind,
        targetId,
      };
    }

    return {
      kind,
    };
  }

  async function registerUpload(blob: UploadedBlobInput) {
    if (kind === "profile-image") {
      return registerProfileImageAction(blob);
    }

    if (kind === "cv") {
      return registerCvAction(blob);
    }

    if (!targetId) {
      return {
        ok: false as const,
        message: "Data sertifikasi tujuan tidak ditemukan.",
      };
    }

    return registerCertificationImageAction(targetId, blob);
  }

  function submitUpload() {
    const file = fileInputRef.current?.files?.[0];

    if (!file) {
      notifyWarning("Berkas belum dipilih", "Pilih satu berkas sebelum memulai pengunggahan.");

      return;
    }

    const typeAllowed = rules.allowedContentTypes.some((type) => type === file.type);

    if (!typeAllowed) {
      notifyWarning("Jenis berkas tidak didukung", "Pilih berkas dengan format yang diizinkan.");

      return;
    }

    if (file.size > rules.maximumSizeInBytes) {
      notifyWarning(
        "Ukuran berkas terlalu besar",
        `Ukuran maksimum yang diizinkan adalah ${formatFileSize(rules.maximumSizeInBytes)}.`,
      );

      return;
    }

    startTransition(async () => {
      try {
        setProgress(0);

        const intent = buildIntent();

        const pathname = buildMediaUploadPath(intent, file);

        const blob = await uploadPresigned(pathname, file, {
          access: "public",

          handleUploadUrl: "/api/admin/media/upload",

          clientPayload: JSON.stringify(intent),

          multipart: file.size > 5 * 1024 * 1024,

          onUploadProgress: ({ percentage }) => {
            setProgress(percentage);
          },
        });

        const result = await registerUpload({
          url: blob.url,
          pathname: blob.pathname,
          originalFilename: file.name,
        });

        if (!result.ok) {
          notifyError("Berkas gagal diunggah", result.message);

          return;
        }

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        setProgress(0);
        notifySuccess("Berkas berhasil diunggah", result.message);

        router.refresh();
      } catch (error) {
        console.error("Pengunggahan media gagal.", error);
        notifyError(
          "Berkas gagal diunggah",
          "Periksa konfigurasi penyimpanan media lalu coba kembali.",
        );
      }
    });
  }

  async function removeCurrent() {
    if (!current) return;

    const confirmed = await confirmDestructiveAction({
      title: `Hapus ${title.toLowerCase()}?`,
      text: `Berkas ${current.originalFilename} akan dihapus dari profil. Tindakan ini tidak dapat dibatalkan.`,
      confirmText: "Ya, hapus berkas",
    });

    if (!confirmed) return;

    startTransition(async () => {
      let result;

      if (kind === "profile-image") {
        result = await removeProfileImageAction();
      } else if (kind === "cv") {
        result = await removeCvAction();
      } else if (targetId) {
        result = await removeCertificationImageAction(targetId);
      } else {
        result = {
          ok: false as const,
          message: "Data sertifikasi tujuan tidak ditemukan.",
        };
      }
      if (result.ok) {
        notifySuccess("Berkas berhasil dihapus", result.message);
        router.refresh();
      } else {
        notifyError("Berkas gagal dihapus", result.message);
      }
    });
  }

  const isImage = current?.mimeType.startsWith("image/") ?? false;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-lg font-semibold">{title}</h2>

        <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>

      {current ? (
        <div className="rounded-xl border border-border p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {isImage ? (
              <div className="relative aspect-square w-full max-w-36 overflow-hidden rounded-lg border border-border bg-muted">
                <Image
                  src={current.storageKey}
                  alt={`Pratinjau ${title.toLowerCase()}`}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex size-24 items-center justify-center rounded-lg border border-border bg-muted">
                <FileText className="size-8 text-muted-foreground" aria-hidden="true" />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{current.originalFilename}</p>

              <p className="mt-1 text-xs text-muted-foreground">
                {current.mimeType} · {formatFileSize(current.sizeBytes)}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline">
                  <a
                    href={current.storageKey}
                    target="_blank"
                    rel="noreferrer"
                    title="Buka berkas yang tersimpan pada tab baru."
                  >
                    {isImage ? (
                      <ImageIcon className="size-4" aria-hidden="true" />
                    ) : (
                      <FileText className="size-4" aria-hidden="true" />
                    )}
                    Buka berkas
                  </a>
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  disabled={isPending}
                  onClick={removeCurrent}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Hapus
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border p-6 text-center">
          <p className="text-sm font-medium">Belum ada berkas yang diunggah</p>
        </div>
      )}

      <div className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor={`media-file-${kind}-${targetId ?? "profile"}`}>
            {current ? "Ganti berkas" : "Unggah berkas"}
          </Label>

          <input
            ref={fileInputRef}
            id={`media-file-${kind}-${targetId ?? "profile"}`}
            type="file"
            accept={rules.allowedContentTypes.join(",")}
            disabled={isPending}
            className="block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-sm file:font-medium disabled:cursor-not-allowed disabled:opacity-50"
          />

          <p className="text-xs text-muted-foreground">
            Ukuran maksimal: {formatFileSize(rules.maximumSizeInBytes)}
          </p>
        </div>

        {isPending && progress > 0 ? (
          <div className="space-y-1">
            <progress className="h-2 w-full" value={progress} max={100} />

            <p className="text-xs text-muted-foreground">
              Sedang mengunggah: {Math.round(progress)}%
            </p>
          </div>
        ) : null}

        <Button
          type="button"
          disabled={isPending}
          onClick={submitUpload}
          title="Unggah berkas yang dipilih ke penyimpanan media portofolio."
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="size-4" aria-hidden="true" />
          )}

          {isPending ? "Sedang mengunggah..." : current ? "Ganti" : "Unggah"}
        </Button>
      </div>
    </div>
  );
}

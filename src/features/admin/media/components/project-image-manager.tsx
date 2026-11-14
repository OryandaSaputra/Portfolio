"use client";

import { uploadPresigned } from "@vercel/blob/client";
import Image from "next/image";
import { ImagePlus, LoaderCircle, Save, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { confirmDestructiveAction, notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { Textarea } from "@/components/ui/textarea";
import {
  deleteProjectImageAction,
  registerProjectImageAction,
  updateProjectImageAction,
} from "@/features/admin/media/actions";
import { buildMediaUploadPath } from "@/features/admin/media/client";
import {
  PROJECT_IMAGE_TYPES,
  formatFileSize,
  getMediaUploadRules,
  type ProjectImageType,
} from "@/features/admin/media/config";
import type { MediaUploadIntent } from "@/features/admin/media/validation";

type ProjectImageRecord = {
  id: string;
  imageType: ProjectImageType;
  caption: string | null;
  altText: string;
  displayOrder: number;
  storageKey: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
};

type ProjectImageManagerProps = {
  projectId: string;
  images: ProjectImageRecord[];
};

export function ProjectImageManager({ projectId, images }: ProjectImageManagerProps) {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageType, setImageType] = useState<ProjectImageType>("screenshot");

  const [altText, setAltText] = useState("");

  const [caption, setCaption] = useState("");

  const [displayOrder, setDisplayOrder] = useState(images.length);

  const [progress, setProgress] = useState(0);

  const [isPending, startTransition] = useTransition();

  const rules = getMediaUploadRules("project-image");

  function uploadImage() {
    const file = fileInputRef.current?.files?.[0];

    if (!file) {
      notifyWarning("Gambar belum dipilih", "Pilih gambar sebelum memulai pengunggahan.");

      return;
    }

    if (!rules.allowedContentTypes.some((type) => type === file.type)) {
      notifyWarning("Format gambar tidak didukung", "Pilih gambar dengan format yang diizinkan.");

      return;
    }

    if (file.size > rules.maximumSizeInBytes) {
      notifyWarning(
        "Ukuran gambar terlalu besar",
        `Ukuran maksimum yang diizinkan adalah ${formatFileSize(rules.maximumSizeInBytes)}.`,
      );

      return;
    }

    if (altText.trim().length < 3) {
      notifyWarning(
        "Teks alternatif belum lengkap",
        "Tuliskan deskripsi gambar minimal tiga karakter agar dapat diakses pembaca layar.",
      );

      return;
    }

    startTransition(async () => {
      try {
        setProgress(0);

        const intent: MediaUploadIntent = {
          kind: "project-image",
          targetId: projectId,
        };

        const blob = await uploadPresigned(buildMediaUploadPath(intent, file), file, {
          access: "public",

          handleUploadUrl: "/api/admin/media/upload",

          clientPayload: JSON.stringify(intent),

          multipart: file.size > 5 * 1024 * 1024,

          onUploadProgress: ({ percentage }) => {
            setProgress(percentage);
          },
        });

        const result = await registerProjectImageAction({
          projectId,
          imageType,
          altText,
          caption,
          displayOrder,

          upload: {
            url: blob.url,
            pathname: blob.pathname,
            originalFilename: file.name,
          },
        });

        if (!result.ok) {
          notifyError("Gambar proyek gagal diunggah", result.message);

          return;
        }

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        setImageType("screenshot");
        setAltText("");
        setCaption("");
        setDisplayOrder(images.length + 1);
        setProgress(0);
        notifySuccess("Gambar proyek berhasil diunggah", result.message);

        router.refresh();
      } catch (error) {
        console.error("Pengunggahan gambar proyek gagal.", error);
        notifyError(
          "Gambar proyek gagal diunggah",
          "Periksa konfigurasi penyimpanan media lalu coba kembali.",
        );
      }
    });
  }

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="project-image-upload-heading"
        className="space-y-5 rounded-xl border border-border p-5"
      >
        <div>
          <h2 id="project-image-upload-heading" className="font-display font-semibold">
            Unggah gambar proyek
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Unggah satu gambar sampul atau beberapa tangkapan layar. Jika sampul baru dipilih,
            sampul sebelumnya otomatis diubah menjadi tangkapan layar.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="projectImageFile">Gambar</Label>

            <input
              ref={fileInputRef}
              id="projectImageFile"
              type="file"
              accept={rules.allowedContentTypes.join(",")}
              disabled={isPending}
              className="block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-sm file:font-medium disabled:cursor-not-allowed disabled:opacity-50"
            />

            <p className="text-xs text-muted-foreground">
              Ukuran maksimal: {formatFileSize(rules.maximumSizeInBytes)}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectImageType">Jenis gambar</Label>

            <select
              id="projectImageType"
              value={imageType}
              onChange={(event) => setImageType(event.target.value as ProjectImageType)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {PROJECT_IMAGE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type === "cover" ? "Sampul" : "Tangkapan layar"}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectImageOrder">Urutan tampilan</Label>

            <Input
              id="projectImageOrder"
              type="number"
              min={0}
              value={displayOrder}
              onChange={(event) => setDisplayOrder(Number(event.target.value))}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="projectImageAlt">Teks alternatif gambar</Label>

            <Input
              id="projectImageAlt"
              value={altText}
              onChange={(event) => setAltText(event.target.value)}
              placeholder="Jelaskan hal yang terlihat pada gambar atau tangkapan layar."
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="projectImageCaption">Keterangan gambar</Label>

            <Textarea
              id="projectImageCaption"
              rows={3}
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
            />
          </div>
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
          onClick={uploadImage}
          title="Unggah gambar ke galeri proyek ini."
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <ImagePlus className="size-4" aria-hidden="true" />
          )}

          {isPending ? "Sedang mengunggah..." : "Unggah gambar"}
        </Button>
      </section>

      <section aria-labelledby="project-gallery-heading" className="space-y-4">
        <div>
          <h2 id="project-gallery-heading" className="font-display text-lg font-semibold">
            Galeri proyek
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Ubah keterangan, tetapkan gambar sampul, atur urutan, atau hapus gambar.
          </p>
        </div>

        {images.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-8 text-center">
            <p className="text-sm font-medium">Belum ada gambar proyek</p>
          </div>
        ) : (
          <div className="grid gap-5 xl:grid-cols-2">
            {images.map((image) => (
              <ProjectImageCard key={image.id} image={image} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

type ProjectImageCardProps = {
  image: ProjectImageRecord;
};

function ProjectImageCard({ image }: ProjectImageCardProps) {
  const router = useRouter();

  const [imageType, setImageType] = useState<ProjectImageType>(image.imageType);

  const [altText, setAltText] = useState(image.altText);

  const [caption, setCaption] = useState(image.caption ?? "");

  const [displayOrder, setDisplayOrder] = useState(image.displayOrder);

  const [isPending, startTransition] = useTransition();

  function save() {
    startTransition(async () => {
      const result = await updateProjectImageAction(image.id, {
        imageType,
        altText,
        caption,
        displayOrder,
      });
      if (result.ok) {
        notifySuccess("Informasi gambar berhasil disimpan", result.message);
        router.refresh();
      } else {
        notifyError("Informasi gambar gagal disimpan", result.message);
      }
    });
  }

  async function remove() {
    const confirmed = await confirmDestructiveAction({
      title: "Hapus gambar proyek?",
      text: `Gambar “${image.altText}” akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`,
      confirmText: "Ya, hapus gambar",
    });

    if (!confirmed) return;

    startTransition(async () => {
      const result = await deleteProjectImageAction(image.id);
      if (result.ok) {
        notifySuccess("Gambar proyek berhasil dihapus", result.message);
        router.refresh();
      } else {
        notifyError("Gambar proyek gagal dihapus", result.message);
      }
    });
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-video w-full bg-muted">
        <Image
          src={image.storageKey}
          alt={image.altText}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={image.imageType === "cover" ? "success" : "secondary"}>
            {image.imageType === "cover" ? "Sampul" : "Tangkapan layar"}
          </Badge>

          <span className="text-xs text-muted-foreground">{formatFileSize(image.sizeBytes)}</span>

          <span className="truncate text-xs text-muted-foreground">{image.originalFilename}</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`type-${image.id}`}>Jenis gambar</Label>

            <select
              id={`type-${image.id}`}
              value={imageType}
              onChange={(event) => setImageType(event.target.value as ProjectImageType)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="cover">Sampul</option>
              <option value="screenshot">Tangkapan layar</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`order-${image.id}`}>Urutan tampilan</Label>

            <Input
              id={`order-${image.id}`}
              type="number"
              min={0}
              value={displayOrder}
              onChange={(event) => setDisplayOrder(Number(event.target.value))}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor={`alt-${image.id}`}>Teks alternatif gambar</Label>

            <Input
              id={`alt-${image.id}`}
              value={altText}
              onChange={(event) => setAltText(event.target.value)}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor={`caption-${image.id}`}>Keterangan gambar</Label>

            <Textarea
              id={`caption-${image.id}`}
              rows={3}
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            disabled={isPending}
            onClick={save}
            title="Simpan jenis, teks alternatif, keterangan, dan urutan gambar."
          >
            {isPending ? (
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="size-4" aria-hidden="true" />
            )}
            Simpan
          </Button>

          <Button
            type="button"
            size="sm"
            variant="destructive"
            disabled={isPending}
            onClick={remove}
            title="Hapus gambar ini dari galeri proyek setelah konfirmasi."
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Hapus
          </Button>
        </div>
      </div>
    </div>
  );
}

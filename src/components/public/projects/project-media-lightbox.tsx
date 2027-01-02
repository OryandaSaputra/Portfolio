"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";

export type ProjectLightboxImage = {
  id: string;
  url: string;
  altText: string;
  caption: string | null;
  imageType?: "cover" | "screenshot";
};

type ProjectMediaLightboxProps = {
  images: ProjectLightboxImage[];
  activeIndex: number | null;
  title: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
};

export function ProjectMediaLightbox({
  images,
  activeIndex,
  title,
  onClose,
  onNavigate,
}: ProjectMediaLightboxProps) {
  const { t } = usePublicI18n();
  const isOpen = activeIndex !== null && images.length > 0;
  const safeIndex =
    activeIndex !== null && images.length > 0
      ? ((activeIndex % images.length) + images.length) % images.length
      : 0;
  const currentImage = isOpen ? images[safeIndex] : null;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (hasMultiple && event.key === "ArrowRight") {
        onNavigate((safeIndex + 1) % images.length);
      } else if (hasMultiple && event.key === "ArrowLeft") {
        onNavigate((safeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasMultiple, images.length, isOpen, onClose, onNavigate, safeIndex]);

  if (!isOpen || !currentImage) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t("Pratinjau gambar")} ${title}`}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 text-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white sm:text-sm">{title}</p>
            {hasMultiple ? (
              <p className="font-mono text-[0.68rem] text-neutral-400">
                {safeIndex + 1} / {images.length}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={currentImage.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1 rounded-full border border-white/20 px-3 text-xs font-medium text-neutral-200 transition-colors hover:border-white/50 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              {t("Tab baru")}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("Tutup pratinjau gambar")}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-neutral-200 transition-colors hover:border-white/50 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative h-[62vh] w-full bg-black sm:h-[70vh]">
          <Image
            src={currentImage.url}
            alt={t(currentImage.altText)}
            fill
            sizes="95vw"
            quality={90}
            className="object-contain p-2 sm:p-4"
          />

          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={() => onNavigate((safeIndex - 1 + images.length) % images.length)}
                aria-label={t("Gambar sebelumnya")}
                className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((safeIndex + 1) % images.length)}
                aria-label={t("Gambar berikutnya")}
                className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>

        {currentImage.caption || hasMultiple ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-5">
            <p className="text-xs leading-5 text-neutral-300">
              {currentImage.caption ? t(currentImage.caption) : t(currentImage.altText)}
            </p>
            {hasMultiple ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {images.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(idx)}
                    aria-label={`${t("Tampilkan gambar")} ${idx + 1}`}
                    aria-pressed={idx === safeIndex}
                    className={`min-h-7 cursor-pointer rounded-full border px-2.5 font-mono text-[0.68rem] transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                      idx === safeIndex
                        ? "border-white bg-white text-black"
                        : "border-white/20 text-neutral-300 hover:border-white/50 hover:text-white"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicProjectImage } from "@/features/public/projects/types";

type ProjectGalleryProps = { images: PublicProjectImage[] };

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const { t } = usePublicI18n();
  if (images.length === 0) return null;

  return (
    <section aria-labelledby="project-gallery-heading" className="space-y-6">
      <SectionHeading
        eyebrow={t("Tampilan Proyek")}
        index={t("ARSIP VISUAL")}
        title={t("Melihat detail lebih dekat.")}
        description={t(
          "Kumpulan gambar dan tangkapan layar yang memperlihatkan bagian penting dari proyek.",
        )}
      />
      <div className="grid gap-5">
        {images.map((image, index) => (
          <figure
            key={image.id}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <a
              href={image.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              aria-label={`${t("Buka gambar ukuran penuh")}: ${t(image.altText)}`}
              title={t("Buka gambar dalam ukuran penuh pada tab baru.")}
            >
              <div className="project-visual relative aspect-video">
                <Image
                  src={image.url}
                  alt={t(image.altText)}
                  fill
                  sizes="(min-width: 1024px) 75vw, 100vw"
                  className="object-contain"
                />
                <span className="absolute right-4 bottom-4 inline-flex size-9 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </a>
            {image.caption ? (
              <figcaption className="flex items-start gap-4 border-t border-border px-5 py-4 text-sm leading-6 text-muted-foreground">
                <span className="font-mono text-[0.65rem] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {t(image.caption)}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}

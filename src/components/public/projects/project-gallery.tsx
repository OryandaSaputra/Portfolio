"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { ProjectMediaLightbox } from "@/components/public/projects/project-media-lightbox";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { SectionHeading } from "@/components/public/section-heading";
import type { PublicProjectImage } from "@/features/public/projects/types";

type ProjectGalleryProps = {
  images: PublicProjectImage[];
  projectName?: string;
};

export function ProjectGallery({ images, projectName = "Galeri Proyek" }: ProjectGalleryProps) {
  const { t } = usePublicI18n();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <section
      id="section-gallery"
      aria-labelledby="project-gallery-heading"
      className="scroll-mt-28 space-y-6"
    >
      <SectionHeading
        eyebrow={t("Tampilan Proyek")}
        index={t("ARSIP VISUAL")}
        title={t("Melihat detail lebih dekat.")}
        description={t(
          "Klik gambar mana pun untuk membuka pratinjau penuh dan menavigasi antar tangkapan layar.",
        )}
      />

      <div className="grid gap-5">
        {images.map((image, index) => (
          <figure
            key={image.id}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group block w-full cursor-zoom-in text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              aria-label={`${t("Perbesar gambar")}: ${t(image.altText)}`}
            >
              <div className="relative aspect-video bg-muted/60">
                <Image
                  src={image.url}
                  alt={t(image.altText)}
                  fill
                  sizes="(min-width: 1024px) 72vw, 100vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-3 py-1.5 text-xs font-medium text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                  {t("Perbesar")}
                </span>
              </div>
            </button>
            {image.caption ? (
              <figcaption className="flex items-start gap-4 border-t border-border px-5 py-4 text-sm leading-6 text-muted-foreground">
                <span className="font-mono text-[0.65rem] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{t(image.caption)}</span>
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      <ProjectMediaLightbox
        images={images}
        activeIndex={activeIndex}
        title={projectName}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIndex) => setActiveIndex(nextIndex)}
      />
    </section>
  );
}

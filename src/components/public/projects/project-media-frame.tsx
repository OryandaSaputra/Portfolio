"use client";

import { Code2, Maximize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import {
  ProjectMediaLightbox,
  type ProjectLightboxImage,
} from "@/components/public/projects/project-media-lightbox";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { formatDisplayHost } from "@/features/public/projects/highlights";

type ProjectMediaFrameProps = {
  projectName: string;
  projectSlug: string;
  liveUrl?: string | null;
  images: ProjectLightboxImage[];
  priority?: boolean;
  badgeText?: string;
  sizes?: string;
};

export function ProjectMediaFrame({
  projectName,
  projectSlug,
  liveUrl,
  images,
  priority = false,
  badgeText,
  sizes = "(min-width: 1024px) 48vw, 100vw",
}: ProjectMediaFrameProps) {
  const { t } = usePublicI18n();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = images.length > 0 ? Math.min(selectedIndex, images.length - 1) : 0;
  const activeImage = images[safeIndex] ?? null;
  const displayHost = formatDisplayHost(liveUrl, projectSlug);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-background/80 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full border border-border bg-muted" />
            <span className="size-2.5 rounded-full border border-border bg-muted" />
            <span className="size-2.5 rounded-full border border-border bg-muted" />
          </div>
          <span className="truncate font-mono text-[0.68rem] text-muted-foreground">
            {displayHost}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {badgeText ? (
            <span className="hidden rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[0.65rem] text-muted-foreground sm:inline-flex">
              {badgeText}
            </span>
          ) : null}
          {activeImage ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`${t("Perbesar pratinjau")} ${projectName}`}
              className="inline-flex min-h-7 cursor-pointer items-center gap-1 rounded-full border border-border bg-card px-2.5 text-[0.7rem] font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Maximize2 className="size-3" aria-hidden="true" />
              {t("Perbesar")}
            </button>
          ) : null}
        </div>
      </div>

      <div className="relative aspect-video w-full overflow-hidden bg-muted/60">
        {activeImage ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`${t("Buka pratinjau ukuran penuh")} ${projectName}`}
            className="group relative block size-full cursor-zoom-in focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Image
              src={activeImage.url}
              alt={t(activeImage.altText) || `${t("Pratinjau proyek")} ${projectName}`}
              fill
              priority={priority}
              quality={84}
              sizes={sizes}
              className="object-contain transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </button>
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground/60">
            <Code2 className="size-10" aria-hidden="true" />
          </div>
        )}
      </div>

      {images.length > 1 || activeImage?.caption ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background/60 px-3.5 py-2.5">
          <p className="min-w-0 truncate text-[0.72rem] text-muted-foreground">
            {activeImage?.caption ? t(activeImage.caption) : t("Klik gambar untuk memperbesar")}
          </p>

          {images.length > 1 ? (
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label={t("Pilih tangkapan layar")}
            >
              {images.map((item, idx) => {
                const isSelected = idx === safeIndex;
                const label =
                  item.imageType === "cover" ? `${idx + 1}. Cover` : `${idx + 1}. Layar ${idx + 1}`;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`min-h-7 cursor-pointer rounded-full border px-2.5 font-mono text-[0.65rem] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                      isSelected
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}

      <ProjectMediaLightbox
        images={images}
        activeIndex={lightboxOpen ? safeIndex : null}
        title={projectName}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(nextIndex) => setSelectedIndex(nextIndex)}
      />
    </div>
  );
}

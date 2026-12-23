import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ErrorStateProps = {
  title?: string;
  description?: string;
  referenceCode?: string;
  action?: ReactNode;
  className?: string;
};

export function ErrorState({
  title = "Terjadi kesalahan",
  description = "Konten yang diminta tidak dapat dimuat. Silakan coba beberapa saat lagi.",
  referenceCode,
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-64 flex-col items-center justify-center rounded-2xl border border-destructive/25 bg-destructive/5 p-8 text-center",
        className,
      )}
      role="alert"
    >
      <div className="flex size-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
        <TriangleAlert className="size-5" aria-hidden="true" />
      </div>

      <h2 className="mt-4 font-display text-lg font-semibold tracking-tight">{title}</h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>

      {referenceCode ? (
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          Kode referensi: {referenceCode}
        </p>
      ) : null}

      {action ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action}</div>
      ) : null}
    </div>
  );
}

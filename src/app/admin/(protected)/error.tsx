"use client";

import { RotateCcw } from "lucide-react";

import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";

type ProtectedAdminErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function ProtectedAdminError({ reset }: ProtectedAdminErrorProps) {
  return (
    <ErrorState
      title="Gagal memuat konten panel administrasi"
      description="Panel administrasi gagal memuat data yang diminta. Silakan coba kembali. Informasi internal basis data atau server tidak ditampilkan."
      action={
        <Button type="button" variant="outline" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Coba lagi
        </Button>
      }
    />
  );
}

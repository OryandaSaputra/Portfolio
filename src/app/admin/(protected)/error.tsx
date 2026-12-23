"use client";

import { LayoutDashboard, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";

type ProtectedAdminErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function ProtectedAdminError({ error, reset }: ProtectedAdminErrorProps) {
  useEffect(() => {
    console.error("Admin route error boundary triggered.", error);
  }, [error]);

  return (
    <ErrorState
      title="Gagal memuat konten admin"
      description="Dasbor admin tidak dapat memuat data yang diminta. Silakan coba lagi atau kembali ke ringkasan dasbor. Detail internal server tidak ditampilkan demi keamanan."
      referenceCode={error.digest}
      action={
        <>
          <Button type="button" variant="outline" onClick={reset}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Coba lagi
          </Button>
          <Button asChild>
            <Link href="/admin/dashboard">
              <LayoutDashboard className="size-4" aria-hidden="true" />
              Kembali ke Dasbor
            </Link>
          </Button>
        </>
      }
    />
  );
}

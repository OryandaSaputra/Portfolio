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
      title="Unable to load admin content"
      description="The admin dashboard could not load the requested data. Please try again. Internal database and server details are not exposed."
      action={
        <Button type="button" variant="outline" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Coba lagi
        </Button>
      }
    />
  );
}

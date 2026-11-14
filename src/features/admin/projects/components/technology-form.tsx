"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createTechnologyAction,
  updateTechnologyAction,
} from "@/features/admin/projects/technology-actions";
import {
  technologyFormSchema,
  type TechnologyFormValues,
} from "@/features/admin/projects/validation";

type TechnologyFormProps = {
  mode: "create" | "edit";
  technologyId?: string;
  defaultValues: TechnologyFormValues;
};

export function TechnologyForm({ mode, technologyId, defaultValues }: TechnologyFormProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TechnologyFormValues>({
    resolver: zodResolver(technologyFormSchema),
    defaultValues,
  });

  const onSubmit = handleSubmit(
    async (values) => {
      const result =
        mode === "create"
          ? await createTechnologyAction(values)
          : technologyId
            ? await updateTechnologyAction(technologyId, values)
            : {
                ok: false as const,
                message: "Identitas teknologi tidak ditemukan.",
              };

      if (!result.ok) {
        notifyError("Gagal menyimpan teknologi", result.message);
        return;
      }

      notifySuccess("Teknologi berhasil disimpan", result.message);

      router.push("/admin/projects/technologies");

      router.refresh();
    },
    () => {
      notifyWarning(
        "Periksa kembali formulir",
        "Lengkapi atau perbaiki bagian yang ditandai sebelum menyimpan perubahan.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="space-y-2">
        <Label htmlFor="name">Nama teknologi</Label>

        <Input id="name" placeholder="Next.js" {...register("name")} />

        <p className="text-xs leading-5 text-muted-foreground">
          Alamat singkat dibuat secara otomatis berdasarkan nama teknologi.
        </p>

        {errors.name?.message ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        <Button asChild variant="outline">
          <Link href="/admin/projects/technologies">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Batal
          </Link>
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}

          {isSubmitting ? "Menyimpan..." : "Simpan teknologi"}
        </Button>
      </div>
    </form>
  );
}

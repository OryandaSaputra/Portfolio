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
                message: "Technology ID was not found.",
              };

      if (!result.ok) {
        notifyError("Failed to save technology", result.message);
        return;
      }

      notifySuccess("Technology saved successfully", result.message);

      router.push("/admin/projects/technologies");

      router.refresh();
    },
    () => {
      notifyWarning(
        "Review the form",
        "Complete or correct the highlighted fields before saving your changes.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="space-y-2">
        <Label htmlFor="name">Technology Name</Label>

        <Input id="name" placeholder="Next.js" {...register("name")} />

        <p className="text-xs leading-5 text-muted-foreground">
          The slug is generated automatically from the technology name.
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
            Cancel
          </Link>
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}

          {isSubmitting ? "Saving..." : "Save Technology"}
        </Button>
      </div>
    </form>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Save } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveProfileAction } from "@/features/admin/profile/actions";
import { profileFormSchema, type ProfileFormValues } from "@/features/admin/profile/validation";

type ProfileFormProps = { defaultValues: ProfileFormValues };

export function ProfileForm({ defaultValues }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({ resolver: zodResolver(profileFormSchema), defaultValues });

  const onSubmit = handleSubmit(
    async (values) => {
      const result = await saveProfileAction(values);

      if (!result.ok) {
        notifyError("Failed to save profile", result.message);
        return;
      }

      notifySuccess("Profile saved successfully", result.message);
    },
    () => {
      notifyWarning(
        "Review the form",
        "Complete or correct the highlighted fields before saving your changes.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" htmlFor="fullName" error={errors.fullName?.message}>
          <Input id="fullName" autoComplete="name" {...register("fullName")} />
        </Field>
        <Field
          label="Professional Title"
          htmlFor="professionalTitle"
          error={errors.professionalTitle?.message}
        >
          <Input id="professionalTitle" {...register("professionalTitle")} />
        </Field>
        <Field label="Location" htmlFor="location" error={errors.location?.message}>
          <Input id="location" {...register("location")} />
        </Field>
        <Field label="Email Address" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" {...register("email")} />
        </Field>
        <Field label="Phone Number" htmlFor="phone" error={errors.phone?.message}>
          <Input id="phone" type="tel" {...register("phone")} />
        </Field>
        <Field label="Career Focus" htmlFor="careerFocus" error={errors.careerFocus?.message}>
          <Input id="careerFocus" {...register("careerFocus")} />
        </Field>
        <div className="md:col-span-2">
          <Field
            label="Short Introduction"
            htmlFor="shortIntroduction"
            error={errors.shortIntroduction?.message}
          >
            <Textarea id="shortIntroduction" rows={5} {...register("shortIntroduction")} />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field
            label="About"
            htmlFor="about"
            error={errors.about?.message}
            hint="Optional. Leave blank if a longer profile summary is not available yet."
          >
            <Textarea id="about" rows={8} {...register("about")} />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field
            label="Hero Tagline"
            htmlFor="heroTagline"
            error={errors.heroTagline?.message}
            hint="Optional. This is not filled automatically because the information is not clearly stated in the résumé."
          >
            <Input id="heroTagline" {...register("heroTagline")} />
          </Field>
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4">
        <input
          type="checkbox"
          className="mt-1 size-4 accent-primary"
          {...register("showPhonePublicly")}
        />
        <span>
          <span className="block text-sm font-medium">
            Show phone number on the public website
          </span>
          <span className="mt-1 block text-sm leading-6 text-muted-foreground">
            Disabled by default to avoid publishing personal contact information unintentionally.
          </span>
        </span>
      </label>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}
          {isSubmitting ? "Saving..." : "Save Profile"}
        </Button>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
};

function Field({ label, htmlFor, error, hint, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint ? <p className="text-xs leading-5 text-muted-foreground">{hint}</p> : null}
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

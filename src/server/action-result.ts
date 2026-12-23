import type { ZodError } from "zod";

export type ActionErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export type FieldErrors = Record<string, string[]>;

export type ActionSuccess<TData = undefined> = [TData] extends [undefined]
  ? {
      ok: true;
      message?: string;
    }
  : {
      ok: true;
      data: TData;
      message?: string;
    };

export type ActionFailure = {
  ok: false;
  code: ActionErrorCode;
  message: string;
  fieldErrors?: FieldErrors;
};

export type ActionResult<TData = undefined> = ActionSuccess<TData> | ActionFailure;

export function actionOk(message?: string): ActionSuccess<undefined> {
  return message ? { ok: true, message } : { ok: true };
}

export function actionOkData<TData>(
  data: TData,
  message?: string,
): {
  ok: true;
  data: TData;
  message?: string;
} {
  return message ? { ok: true, data, message } : { ok: true, data };
}

export function actionFail(
  code: ActionErrorCode,
  message: string,
  fieldErrors?: FieldErrors,
): ActionFailure {
  return {
    ok: false,
    code,
    message,
    ...(fieldErrors && Object.keys(fieldErrors).length > 0 ? { fieldErrors } : {}),
  };
}

export function formatZodFieldErrors(error: ZodError): FieldErrors {
  const fieldErrors: FieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.map(String).join(".") : "_form";
    const existing = fieldErrors[key] ?? [];

    if (!existing.includes(issue.message)) {
      existing.push(issue.message);
    }

    fieldErrors[key] = existing;
  }

  return fieldErrors;
}

export function actionFailFromZod(
  error: ZodError,
  fallbackMessage = "Periksa kembali data yang Anda masukkan.",
): ActionFailure {
  const fieldErrors = formatZodFieldErrors(error);
  const firstMessage = error.issues[0]?.message ?? fallbackMessage;

  return actionFail("VALIDATION_ERROR", firstMessage, fieldErrors);
}

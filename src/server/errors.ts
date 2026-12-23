import "server-only";

export type AppErrorCode =
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export class AppError extends Error {
  readonly code: AppErrorCode;
  readonly statusCode: number;

  constructor(code: AppErrorCode, message: string, statusCode: number) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.statusCode = statusCode;
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Autentikasi administrator diperlukan.") {
    super("UNAUTHORIZED", message, 401);
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Anda tidak memiliki izin untuk mengakses sumber daya ini.") {
    super("FORBIDDEN", message, 403);
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Data yang diminta tidak ditemukan.") {
    super("NOT_FOUND", message, 404);
    this.name = "NotFoundError";
  }
}

export class ValidationError extends AppError {
  constructor(message = "Permintaan tidak valid.") {
    super("VALIDATION_ERROR", message, 400);
    this.name = "ValidationError";
  }
}

export class RateLimitError extends AppError {
  constructor(message = "Terlalu banyak permintaan. Silakan coba beberapa saat lagi.") {
    super("RATE_LIMITED", message, 429);
    this.name = "RateLimitError";
  }
}

export function extractAppError(error: unknown): AppError | null {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error && error.cause instanceof AppError) {
    return error.cause;
  }

  return null;
}

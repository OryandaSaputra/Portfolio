type SentryScrubbableEvent = {
  user?: unknown;
  request?: {
    cookies?: unknown;
    headers?: Record<string, string>;
    data?: unknown;
  };
};

const SENSITIVE_HEADER_KEYS = new Set([
  "authorization",
  "cookie",
  "set-cookie",
  "x-forwarded-for",
  "x-real-ip",
  "x-vercel-forwarded-for",
]);

export function scrubSentryEvent<T extends SentryScrubbableEvent>(event: T): T {
  const sanitized = { ...event };

  delete sanitized.user;

  if (sanitized.request) {
    const requestCopy = { ...sanitized.request };

    delete requestCopy.cookies;
    delete requestCopy.data;

    if (requestCopy.headers) {
      const safeHeaders: Record<string, string> = {};

      for (const [key, value] of Object.entries(requestCopy.headers)) {
        if (!SENSITIVE_HEADER_KEYS.has(key.toLowerCase())) {
          safeHeaders[key] = value;
        }
      }

      requestCopy.headers = safeHeaders;
    }

    sanitized.request = requestCopy;
  }

  return sanitized;
}

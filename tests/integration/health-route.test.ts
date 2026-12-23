import { beforeEach, describe, expect, it, vi } from "vitest";

const { executeMock } = vi.hoisted(() => ({
  executeMock: vi.fn(),
}));

vi.mock("@/server/db/client", () => ({
  db: {
    execute: executeMock,
  },
}));

import { GET } from "@/app/api/health/route";
import { scrubSentryEvent } from "@/lib/sentry";

beforeEach(() => {
  executeMock.mockReset();
});

describe("GET /api/health", () => {
  it("returns 200 OK with database latency and no-store header when DB is reachable", async () => {
    executeMock.mockResolvedValueOnce({ rows: [{ "?column?": 1 }] });

    const response = await GET();
    const body = (await response.json()) as {
      status: string;
      timestamp: string;
      checks: { database: { status: string; latencyMs: number } };
    };

    expect(response.status).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.checks.database.status).toBe("up");
    expect(typeof body.checks.database.latencyMs).toBe("number");
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("returns 503 Service Unavailable without leaking internal DB errors", async () => {
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    executeMock.mockRejectedValueOnce(new Error("password authentication failed for neon_secret"));

    const response = await GET();
    const text = await response.text();
    const body = JSON.parse(text) as {
      status: string;
      checks: { database: { status: string } };
    };

    expect(response.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks.database.status).toBe("down");
    expect(text).not.toContain("neon_secret");
    expect(response.headers.get("cache-control")).toContain("no-store");

    consoleErrorSpy.mockRestore();
  });
});

describe("scrubSentryEvent", () => {
  it("strips PII fields and sensitive request headers while keeping safe metadata", () => {
    const scrubbed = scrubSentryEvent({
      user: { email: "admin@oryanda.my.id", ip_address: "203.0.113.10" },
      request: {
        cookies: { __Host_session: "secret" },
        data: { password: "secret-password" },
        headers: {
          Authorization: "Bearer secret",
          Cookie: "session=abc",
          "X-Forwarded-For": "203.0.113.10",
          "User-Agent": "Vitest",
        },
      },
    });

    expect(scrubbed.user).toBeUndefined();
    expect(scrubbed.request?.cookies).toBeUndefined();
    expect(scrubbed.request?.data).toBeUndefined();
    expect(scrubbed.request?.headers).toEqual({
      "User-Agent": "Vitest",
    });
  });
});

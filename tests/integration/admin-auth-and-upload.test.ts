import { beforeEach, describe, expect, it, vi } from "vitest";

const { getCurrentAdminMock, redirectMock } = vi.hoisted(() => ({
  getCurrentAdminMock: vi.fn(),
  redirectMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  redirect: redirectMock,
}));

vi.mock("@/server/auth/session", () => ({
  getCurrentAdmin: getCurrentAdminMock,
}));

vi.mock("@/server/db/client", () => ({
  db: {},
}));

vi.mock("@vercel/blob", () => ({
  issueSignedToken: vi.fn(),
}));

vi.mock("@vercel/blob/client", () => ({
  handleUploadPresigned: vi.fn(
    async ({
      body,
      getSignedToken,
    }: {
      body: { payload?: { pathname?: string; clientPayload?: string | null } };
      getSignedToken: (pathname: string, clientPayload?: string | null) => Promise<unknown>;
    }) => {
      const pathname = body.payload?.pathname ?? "uploads/profile/avatar.png";
      const clientPayload = body.payload?.clientPayload ?? null;

      return getSignedToken(pathname, clientPayload);
    },
  ),
}));

import { POST } from "@/app/api/admin/media/upload/route";
import { requireAdminApi } from "@/server/auth/guards";
import { UnauthorizedError } from "@/server/errors";

beforeEach(() => {
  getCurrentAdminMock.mockReset();
  redirectMock.mockReset();
});

describe("requireAdminApi guard", () => {
  it("throws UnauthorizedError (401) when no active admin session exists", async () => {
    getCurrentAdminMock.mockResolvedValueOnce(null);

    await expect(requireAdminApi()).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it("returns the authenticated admin record when session is valid", async () => {
    const admin = { id: 1, email: "admin@oryanda.my.id" };
    getCurrentAdminMock.mockResolvedValueOnce(admin);

    await expect(requireAdminApi()).resolves.toEqual(admin);
  });
});

describe("POST /api/admin/media/upload", () => {
  it("returns 400 Bad Request with no-store header for malformed JSON", async () => {
    const request = new Request("http://localhost:3000/api/admin/media/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{invalid-json",
    });

    const response = await POST(request);
    const body = (await response.json()) as { error: string };

    expect(response.status).toBe(400);
    expect(body.error).toBeTruthy();
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("returns 401 Unauthorized when an unauthenticated client requests a signed upload token", async () => {
    getCurrentAdminMock.mockResolvedValueOnce(null);

    const request = new Request("http://localhost:3000/api/admin/media/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "blob.generate-client-token",
        payload: {
          pathname: "uploads/profile/avatar.png",
          clientPayload: JSON.stringify({ kind: "profile-image" }),
        },
      }),
    });

    const response = await POST(request);
    const body = (await response.json()) as { error: string; code: string };

    expect(response.status).toBe(401);
    expect(body.code).toBe("UNAUTHORIZED");
    expect(response.headers.get("cache-control")).toContain("no-store");
  });
});

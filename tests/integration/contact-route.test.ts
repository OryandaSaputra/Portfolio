import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockSelect, mockInsert, mockRevalidatePath, mockSendTelegram, mockGetClientIp } =
  vi.hoisted(() => ({
    mockSelect: vi.fn(),
    mockInsert: vi.fn(),
    mockRevalidatePath: vi.fn(),
    mockSendTelegram: vi.fn(),
    mockGetClientIp: vi.fn(),
  }));

vi.mock("next/cache", () => ({
  revalidatePath: mockRevalidatePath,
}));

vi.mock("@/server/auth/rate-limit", () => ({
  getClientIp: mockGetClientIp,
}));

vi.mock("@/server/notifications/telegram", () => ({
  sendTelegramContactNotification: mockSendTelegram,
}));

vi.mock("@/server/db/client", () => ({
  db: {
    select: mockSelect,
    insert: mockInsert,
  },
}));

import { POST } from "@/app/api/contact/route";
import { resetContactIpRateLimitStore } from "@/server/contact/rate-limit";

function createValidPayload() {
  return {
    name: "Rina Wijaya",
    organization: "PT Digital Nusantara",
    email: "rina@nusantara.id",
    purpose: "recruitment",
    subject: "Peluang Software Engineer",
    message: "Halo Oryanda, kami ingin mengundang Anda untuk sesi wawancara teknis.",
    website: "",
  };
}

function createJsonRequest(body: unknown) {
  return new Request("https://www.oryanda.my.id/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function mockDbSelectSequence(options: {
  contactFormEnabled?: boolean;
  recentEmailCount?: number;
}) {
  const settingsLimit = vi
    .fn()
    .mockResolvedValue(
      options.contactFormEnabled === undefined
        ? []
        : [{ contactFormEnabled: options.contactFormEnabled }],
    );
  const settingsWhere = vi.fn().mockReturnValue({ limit: settingsLimit });
  const settingsFrom = vi.fn().mockReturnValue({ where: settingsWhere });

  const floodWhere = vi.fn().mockResolvedValue([{ total: options.recentEmailCount ?? 0 }]);
  const floodFrom = vi.fn().mockReturnValue({ where: floodWhere });

  mockSelect.mockReturnValueOnce({ from: settingsFrom }).mockReturnValueOnce({ from: floodFrom });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    resetContactIpRateLimitStore();
    mockSelect.mockReset();
    mockInsert.mockReset();
    mockRevalidatePath.mockReset();
    mockSendTelegram.mockReset();
    mockGetClientIp.mockReset();

    mockGetClientIp.mockReturnValue("203.0.113.10");
    mockSendTelegram.mockResolvedValue({ sent: true });
  });

  it("returns 400 with fieldErrors when payload is invalid", async () => {
    const response = await POST(
      createJsonRequest({
        name: "A",
        email: "invalid-email",
        purpose: "recruitment",
        subject: "Hi",
        message: "Terlalu pendek",
      }),
    );

    const body = (await response.json()) as { ok: boolean; fieldErrors?: Record<string, string[]> };

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.fieldErrors?.email).toBeDefined();
    expect(mockInsert).not.toHaveBeenCalled();
  });

  it("silently drops honeypot bot submissions without inserting or notifying", async () => {
    const response = await POST(
      createJsonRequest({
        ...createValidPayload(),
        website: "https://spam-bot.example",
      }),
    );

    const body = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(mockSelect).not.toHaveBeenCalled();
    expect(mockInsert).not.toHaveBeenCalled();
    expect(mockSendTelegram).not.toHaveBeenCalled();
  });

  it("returns 503 when contact form is disabled in site settings", async () => {
    mockDbSelectSequence({ contactFormEnabled: false });

    const response = await POST(createJsonRequest(createValidPayload()));
    const body = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(503);
    expect(body.ok).toBe(false);
    expect(mockInsert).not.toHaveBeenCalled();
  });

  it("saves valid message, revalidates admin inbox, and triggers Telegram notification", async () => {
    mockDbSelectSequence({ contactFormEnabled: true, recentEmailCount: 0 });

    const returning = vi.fn().mockResolvedValue([{ id: "msg-uuid-1" }]);
    const values = vi.fn().mockReturnValue({ returning });
    mockInsert.mockReturnValue({ values });

    const response = await POST(createJsonRequest(createValidPayload()));
    const body = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(201);
    expect(body.ok).toBe(true);
    expect(values).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Rina Wijaya (PT Digital Nusantara)",
        email: "rina@nusantara.id",
        subject: "[Rekrutmen] Peluang Software Engineer",
        status: "unread",
      }),
    );
    expect(mockRevalidatePath).toHaveBeenCalledWith("/admin/messages");
    expect(mockRevalidatePath).toHaveBeenCalledWith("/admin/dashboard");
    expect(mockSendTelegram).toHaveBeenCalledTimes(1);
  });

  it("returns 429 with Retry-After when IP exceeds rate limit", async () => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      mockDbSelectSequence({ contactFormEnabled: true, recentEmailCount: 0 });
      const returning = vi.fn().mockResolvedValue([{ id: `msg-${attempt}` }]);
      mockInsert.mockReturnValue({ values: vi.fn().mockReturnValue({ returning }) });

      const res = await POST(createJsonRequest(createValidPayload()));
      expect(res.status).toBe(201);
    }

    const blocked = await POST(createJsonRequest(createValidPayload()));

    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBeTruthy();
  });
});

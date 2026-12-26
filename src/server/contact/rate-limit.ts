import "server-only";

import { and, count, eq, gte } from "drizzle-orm";

import { db } from "@/server/db/client";
import { contactMessages } from "@/server/db/schema";

const CONTACT_WINDOW_MS = 15 * 60 * 1000; // 15 menit
const MAX_REQUESTS_PER_IP = 5;
const MAX_MESSAGES_PER_EMAIL = 3;
const MAX_TRACKED_IPS = 2000;

const ipRequestTimestamps = new Map<string, number[]>();

export type ContactRateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

function pruneIpStore(now: number): void {
  const windowStart = now - CONTACT_WINDOW_MS;

  for (const [key, timestamps] of ipRequestTimestamps.entries()) {
    const recent = timestamps.filter((timestamp) => timestamp >= windowStart);

    if (recent.length === 0) {
      ipRequestTimestamps.delete(key);
    } else {
      ipRequestTimestamps.set(key, recent);
    }
  }

  if (ipRequestTimestamps.size > MAX_TRACKED_IPS) {
    const overflow = ipRequestTimestamps.size - MAX_TRACKED_IPS;
    let removed = 0;

    for (const key of ipRequestTimestamps.keys()) {
      ipRequestTimestamps.delete(key);
      removed += 1;
      if (removed >= overflow) break;
    }
  }
}

export function checkAndConsumeContactIpRateLimit(
  ip: string,
  now = Date.now(),
): ContactRateLimitResult {
  pruneIpStore(now);

  const normalizedKey = ip.trim() || "unknown";
  const windowStart = now - CONTACT_WINDOW_MS;
  const recent = (ipRequestTimestamps.get(normalizedKey) ?? []).filter(
    (timestamp) => timestamp >= windowStart,
  );

  if (recent.length >= MAX_REQUESTS_PER_IP) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + CONTACT_WINDOW_MS - now) / 1000));

    return {
      allowed: false,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  ipRequestTimestamps.set(normalizedKey, recent);

  return {
    allowed: true,
    retryAfterSeconds: 0,
  };
}

export async function checkContactEmailFloodLimit(
  normalizedEmail: string,
  now = new Date(),
): Promise<ContactRateLimitResult> {
  const windowStart = new Date(now.getTime() - CONTACT_WINDOW_MS);

  const [result] = await db
    .select({
      total: count(),
    })
    .from(contactMessages)
    .where(
      and(eq(contactMessages.email, normalizedEmail), gte(contactMessages.createdAt, windowStart)),
    );

  if ((result?.total ?? 0) >= MAX_MESSAGES_PER_EMAIL) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(CONTACT_WINDOW_MS / 1000),
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
  };
}

export function resetContactIpRateLimitStore(): void {
  ipRequestTimestamps.clear();
}

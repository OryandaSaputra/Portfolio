import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/server/db/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
} as const;

export async function GET(): Promise<NextResponse> {
  const startedAt = Date.now();
  const timestamp = new Date().toISOString();

  try {
    await db.execute(sql`SELECT 1`);

    return NextResponse.json(
      {
        status: "ok",
        timestamp,
        checks: {
          database: {
            status: "up",
            latencyMs: Date.now() - startedAt,
          },
        },
      },
      {
        status: 200,
        headers: NO_STORE_HEADERS,
      },
    );
  } catch (error) {
    console.error("Healthcheck database probe failed.", error);

    return NextResponse.json(
      {
        status: "degraded",
        timestamp,
        checks: {
          database: {
            status: "down",
          },
        },
      },
      {
        status: 503,
        headers: NO_STORE_HEADERS,
      },
    );
  }
}

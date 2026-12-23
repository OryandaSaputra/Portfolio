import "server-only";

import { and, count, desc, eq, ilike, or } from "drizzle-orm";

import { db } from "@/server/db/client";
import { contactMessages } from "@/server/db/schema";

export type AdminMessageStatus = "unread" | "read" | "archived";
export type AdminMessageFilter = "all" | AdminMessageStatus;

export type AdminContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: AdminMessageStatus;
  readAt: Date | null;
  archivedAt: Date | null;
  createdAt: Date;
};

export type AdminMessagesPageData = {
  messages: AdminContactMessage[];
  counts: {
    all: number;
    unread: number;
    read: number;
    archived: number;
  };
};

export function parseAdminMessageFilter(value: string | undefined): AdminMessageFilter {
  if (value === "unread" || value === "read" || value === "archived") {
    return value;
  }

  return "all";
}

export async function getAdminMessagesPageData(options: {
  status: AdminMessageFilter;
  query?: string;
}): Promise<AdminMessagesPageData> {
  const trimmedQuery = options.query?.trim() ?? "";
  const conditions = [];

  if (options.status !== "all") {
    conditions.push(eq(contactMessages.status, options.status));
  }

  if (trimmedQuery.length > 0) {
    const pattern = `%${trimmedQuery}%`;
    conditions.push(
      or(
        ilike(contactMessages.name, pattern),
        ilike(contactMessages.email, pattern),
        ilike(contactMessages.subject, pattern),
        ilike(contactMessages.message, pattern),
      ),
    );
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const [rows, statusCountRows] = await Promise.all([
    db
      .select({
        id: contactMessages.id,
        name: contactMessages.name,
        email: contactMessages.email,
        subject: contactMessages.subject,
        message: contactMessages.message,
        status: contactMessages.status,
        readAt: contactMessages.readAt,
        archivedAt: contactMessages.archivedAt,
        createdAt: contactMessages.createdAt,
      })
      .from(contactMessages)
      .where(whereClause)
      .orderBy(desc(contactMessages.createdAt))
      .limit(100),

    db
      .select({
        status: contactMessages.status,
        total: count(),
      })
      .from(contactMessages)
      .groupBy(contactMessages.status),
  ]);

  const counts = {
    all: 0,
    unread: 0,
    read: 0,
    archived: 0,
  };

  for (const entry of statusCountRows) {
    counts[entry.status] = entry.total;
    counts.all += entry.total;
  }

  return {
    messages: rows,
    counts,
  };
}

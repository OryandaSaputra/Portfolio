import "server-only";

import { redirect } from "next/navigation";

import { getCurrentAdmin, type CurrentAdmin } from "@/server/auth/session";
import { UnauthorizedError } from "@/server/errors";

export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin");
  }

  return admin;
}

export async function requireAdminApi(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    throw new UnauthorizedError("Sesi administrator tidak valid atau telah berakhir.");
  }

  return admin;
}

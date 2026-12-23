import { describe, expect, it } from "vitest";

import { hashPassword, passwordHashNeedsRehash, verifyPassword } from "@/server/auth/password";

describe("argon2 password hashing", () => {
  it("hashes and verifies matching passwords while rejecting wrong passwords", async () => {
    const hash = await hashPassword("super-secure-admin-passphrase-2026");

    expect(hash.startsWith("$argon2id$")).toBe(true);
    await expect(verifyPassword(hash, "super-secure-admin-passphrase-2026")).resolves.toBe(true);
    await expect(verifyPassword(hash, "wrong-password")).resolves.toBe(false);
    expect(passwordHashNeedsRehash(hash)).toBe(false);
  });

  it("handles malformed hashes gracefully", async () => {
    await expect(verifyPassword("not-a-valid-hash", "any-password")).resolves.toBe(false);
    expect(passwordHashNeedsRehash("not-a-valid-hash")).toBe(true);
  });
});

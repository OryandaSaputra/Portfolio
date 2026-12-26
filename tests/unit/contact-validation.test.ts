import { describe, expect, it } from "vitest";

import {
  buildGuidedMessagePreview,
  contactSubmissionSchema,
  formatContactSenderName,
  formatContactStoredSubject,
} from "@/features/public/contact/validation";
import { getEmailComposeHref, getMailtoHref } from "@/lib/contact-links";
import { escapeTelegramHtml, formatTelegramContactMessage } from "@/server/notifications/telegram";

describe("contact validation and guided message helpers", () => {
  it("accepts a valid recruitment submission and normalizes email", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "  Rina Wijaya ",
      organization: "PT Digital Nusantara",
      email: "  Rina@Nusantara.ID ",
      purpose: "recruitment",
      subject: "Lowongan Full-Stack Engineer",
      message: "Halo Oryanda, kami tertarik menjadwalkan sesi wawancara awal minggu depan.",
      website: "",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Rina Wijaya");
      expect(result.data.email).toBe("rina@nusantara.id");
    }
  });

  it("rejects invalid email and overly short message", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "Budi",
      email: "bukan-email",
      purpose: "freelance",
      subject: "Web",
      message: "Halo",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join("."));
      expect(paths).toContain("email");
      expect(paths).toContain("message");
    }
  });

  it("formats stored sender name and subject prefix cleanly without duplication", () => {
    expect(formatContactSenderName("Rina", "PT Nusantara")).toBe("Rina (PT Nusantara)");
    expect(formatContactSenderName("Rina", "  ")).toBe("Rina");
    expect(formatContactStoredSubject("recruitment", "Interview Engineer")).toBe(
      "[Rekrutmen] Interview Engineer",
    );
    expect(formatContactStoredSubject("recruitment", "[Rekrutmen] Interview Engineer")).toBe(
      "[Rekrutmen] Interview Engineer",
    );
  });

  it("builds a readable guided message preview", () => {
    const preview = buildGuidedMessagePreview({
      recipientName: "Oryanda Saputra",
      name: "Rina",
      organization: "PT Nusantara",
      email: "rina@nusantara.id",
      purpose: "recruitment",
      subject: "Lowongan Full-Stack",
      message: "Mari jadwalkan panggilan perkenalan.",
    });

    expect(preview).toContain("Halo Oryanda Saputra,");
    expect(preview).toContain("Rina — PT Nusantara");
    expect(preview).toContain("Peluang Kerja (Full-Time / Magang)");
    expect(preview).toContain("Mari jadwalkan panggilan perkenalan.");
  });

  it("builds mailto and Gmail compose URLs with prefilled subject and body", () => {
    const mailto = getMailtoHref("oryanda@example.com", {
      subject: "Diskusi Kerja",
      body: "Halo Oryanda",
    });
    const gmail = getEmailComposeHref("oryanda@example.com", {
      subject: "Diskusi Kerja",
      body: "Halo Oryanda",
    });

    expect(mailto).toContain("mailto:oryanda@example.com?");
    expect(mailto).toContain("subject=Diskusi+Kerja");
    expect(gmail).toContain("https://mail.google.com/mail/?");
    expect(gmail).toContain("to=oryanda%40example.com");
    expect(gmail).toContain("su=Diskusi+Kerja");
  });

  it("escapes HTML safely in Telegram notifications", () => {
    expect(escapeTelegramHtml("<script>alert('x') & ok</script>")).toBe(
      "&lt;script&gt;alert('x') &amp; ok&lt;/script&gt;",
    );

    const formatted = formatTelegramContactMessage(
      {
        id: "msg-1",
        name: "A & B <HR>",
        email: "hr@example.com",
        subject: "[Rekrutmen] Full-Stack",
        message: "Tertarik berdiskusi > lanjut.",
      },
      "https://www.oryanda.my.id",
    );

    expect(formatted).toContain("A &amp; B &lt;HR&gt;");
    expect(formatted).toContain("https://www.oryanda.my.id/admin/messages");
  });
});

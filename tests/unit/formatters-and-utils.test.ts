import { describe, expect, it } from "vitest";

import {
  listToMultilineText,
  multilineTextToList,
  toNullableText,
} from "@/features/admin/content/utils";
import {
  createSlug,
  jsonToStringArray,
  parseMultilineList,
  toMultilineText,
} from "@/features/admin/projects/utils";
import {
  formatGpaDisplay,
  normalizeSocialLabel,
  parseDescriptionBlocks,
  stripLeadingBullet,
} from "@/features/public/home/formatters";

describe("public home formatters", () => {
  it("normalizes common social media typos and casing", () => {
    expect(normalizeSocialLabel("Linkedln", "linkedin")).toBe("LinkedIn");
    expect(normalizeSocialLabel("github")).toBe("GitHub");
    expect(normalizeSocialLabel("  ", "linkedin")).toBe("LinkedIn");
    expect(normalizeSocialLabel("Portfolio Blog")).toBe("Portfolio Blog");
  });

  it("formats GPA with two decimals and safe fallback scale", () => {
    expect(formatGpaDisplay(3.34, 4)).toBe("3.34 / 4.00");
    expect(formatGpaDisplay(3.9, 0)).toBe("3.90 / 4.00");
  });

  it("strips leading markdown bullets cleanly", () => {
    expect(stripLeadingBullet("* Memimpin koordinasi tim")).toBe("Memimpin koordinasi tim");
    expect(stripLeadingBullet("- Mengelola insiden keamanan")).toBe("Mengelola insiden keamanan");
    expect(stripLeadingBullet("• Menyusun dokumentasi")).toBe("Menyusun dokumentasi");
  });

  it("parses mixed paragraph and asterisk bullet blocks into semantic structures", () => {
    const input = [
      "Ringkasan peran organisasi selama satu periode.",
      "",
      "* Memimpin rapat evaluasi bulanan",
      "* Mengelola program kerja teknis",
    ].join("\n");

    expect(parseDescriptionBlocks(input)).toEqual([
      {
        type: "paragraph",
        text: "Ringkasan peran organisasi selama satu periode.",
      },
      {
        type: "list",
        items: ["Memimpin rapat evaluasi bulanan", "Mengelola program kerja teknis"],
      },
    ]);
  });

  it("splits single-line inline asterisk lists into separate list items", () => {
    const input = "* Memimpin tim inti * Mengelola dokumentasi operasional";

    expect(parseDescriptionBlocks(input)).toEqual([
      {
        type: "list",
        items: ["Memimpin tim inti", "Mengelola dokumentasi operasional"],
      },
    ]);
  });
});

describe("admin content and project utilities", () => {
  it("generates clean lowercase slugs with ampersands and accents normalized", () => {
    expect(createSlug("Sistem Informasi & Pelaporan Akademik!")).toBe(
      "sistem-informasi-and-pelaporan-akademik",
    );
    expect(createSlug("  Café Portal 2026  ")).toBe("cafe-portal-2026");
  });

  it("deduplicates multiline text lists and converts empty text to null", () => {
    expect(parseMultilineList("Next.js\nTypeScript\nNext.js\n  ")).toEqual([
      "Next.js",
      "TypeScript",
    ]);
    expect(multilineTextToList("Satu\r\nDua\r\nSatu")).toEqual(["Satu", "Dua"]);
    expect(listToMultilineText(["Satu", "Dua"])).toBe("Satu\nDua");
    expect(toNullableText("   ")).toBeNull();
    expect(toNullableText("  Oryanda  ")).toBe("Oryanda");
    expect(jsonToStringArray(["A", 123, "", "B"])).toEqual(["A", "B"]);
    expect(toMultilineText(["A", "B"])).toBe("A\nB");
  });
});

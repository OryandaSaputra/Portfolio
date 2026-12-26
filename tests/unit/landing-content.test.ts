import { describe, expect, it } from "vitest";

import {
  DEFAULT_HERO_PROOF_HIGHLIGHTS,
  DEFAULT_LANDING_PAGE_CONTENT,
  mergeLandingPageContent,
} from "@/features/public/site/landing-content";

describe("mergeLandingPageContent", () => {
  it("hydrates default availability badge and proof highlights for legacy CMS payloads", () => {
    const merged = mergeLandingPageContent({
      hero: {
        headline: "Custom Headline Owner",
      },
    });

    expect(merged.hero.headline).toBe("Custom Headline Owner");
    expect(merged.hero.availabilityActive).toBe(true);
    expect(merged.hero.availabilityBadge).toBe(DEFAULT_LANDING_PAGE_CONTENT.hero.availabilityBadge);
    expect(merged.hero.proofHighlights).toEqual(DEFAULT_HERO_PROOF_HIGHLIGHTS);
  });

  it("respects owner-provided availability toggle and custom proof highlights", () => {
    const merged = mergeLandingPageContent({
      hero: {
        availabilityActive: false,
        availabilityBadge: "Menerima Proyek Terbatas",
        proofHighlights: [
          {
            eyebrow: "Fokus",
            title: "Next.js & PostgreSQL",
            detail: "Pengembangan sistem informasi produksi.",
          },
        ],
      },
    });

    expect(merged.hero.availabilityActive).toBe(false);
    expect(merged.hero.availabilityBadge).toBe("Menerima Proyek Terbatas");
    expect(merged.hero.proofHighlights).toHaveLength(1);
    expect(merged.hero.proofHighlights?.[0]?.title).toBe("Next.js & PostgreSQL");
  });
});

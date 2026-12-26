import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { trackMock } = vi.hoisted(() => ({
  trackMock: vi.fn(),
}));

vi.mock("@vercel/analytics", () => ({
  track: trackMock,
}));

import { trackPortfolioEvent } from "@/lib/analytics";

describe("trackPortfolioEvent", () => {
  const originalWindow = globalThis.window;

  beforeEach(() => {
    trackMock.mockReset();
  });

  afterEach(() => {
    if (originalWindow === undefined) {
      Reflect.deleteProperty(globalThis, "window");
    } else {
      Object.defineProperty(globalThis, "window", {
        value: originalWindow,
        configurable: true,
        writable: true,
      });
    }
  });

  it("does nothing when window is undefined (SSR/server)", () => {
    Reflect.deleteProperty(globalThis, "window");

    trackPortfolioEvent("cv_download", { source: "hero" });

    expect(trackMock).not.toHaveBeenCalled();
  });

  it("forwards event name and properties when running in browser", () => {
    Object.defineProperty(globalThis, "window", {
      value: {},
      configurable: true,
      writable: true,
    });

    trackPortfolioEvent("cv_download", { source: "hero" });
    trackPortfolioEvent("hero_copy_email");

    expect(trackMock).toHaveBeenNthCalledWith(1, "cv_download", { source: "hero" });
    expect(trackMock).toHaveBeenNthCalledWith(2, "hero_copy_email");
  });

  it("swallows runtime analytics errors safely", () => {
    Object.defineProperty(globalThis, "window", {
      value: {},
      configurable: true,
      writable: true,
    });
    trackMock.mockImplementationOnce(() => {
      throw new Error("blocked");
    });

    expect(() => trackPortfolioEvent("contact_form_submit")).not.toThrow();
  });
});

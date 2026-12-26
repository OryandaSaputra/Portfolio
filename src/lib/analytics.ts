import { track } from "@vercel/analytics";

export type PortfolioAnalyticsEvent =
  | "cv_download"
  | "contact_form_submit"
  | "contact_copy_brief"
  | "contact_copy_email"
  | "contact_email_click"
  | "hero_copy_email"
  | "social_link_click"
  | "project_view"
  | "project_demo_click"
  | "project_repo_click";

export type PortfolioAnalyticsProps = Record<string, string | number | boolean>;

export function trackPortfolioEvent(
  event: PortfolioAnalyticsEvent,
  properties?: PortfolioAnalyticsProps,
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    if (properties && Object.keys(properties).length > 0) {
      track(event, properties);
      return;
    }

    track(event);
  } catch {
    // Analytics must never interrupt visitor interactions.
  }
}

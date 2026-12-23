import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/server/env";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/api/"],
    },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}

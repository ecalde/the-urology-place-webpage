import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/lib/site-metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    sitemap: `${SITE_URL}/sitemap.xml`,
    rules: [
      {
        userAgent: "*",
        disallow: [
          "/studio",
          "/studio/",
          "/studio/*",
          "/api",
          "/api/",
          "/api/*",
          "/circumcision-photos",
          "/circumcision-photos/",
          "/circumcision-photos/*",
        ],
      },
    ],
  };
}


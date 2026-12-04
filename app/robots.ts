import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/links";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/de/admin", "/en/admin", "/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

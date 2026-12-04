import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/links";

const pages = ["", "/best", "/events", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(l =>
    pages.map(p => ({
      url: `${SITE_URL}/${l}${p}`,
      alternates: { languages: Object.fromEntries(locales.map(x => [x, `${SITE_URL}/${x}${p}`])) },
    })),
  );
}

import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: siteOrigin ? "/" : undefined, disallow: siteOrigin ? undefined : "/" },
    sitemap: siteOrigin ? `${siteOrigin}/sitemap.xml` : undefined };
}

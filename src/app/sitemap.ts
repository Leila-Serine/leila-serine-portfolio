import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return [{ url: `${siteOrigin}/` }, ...projects.map(({ slug }) => ({url: `${siteOrigin}/projects/${slug}/`}))];
}

import type { MetadataRoute } from "next";
import { alternativas, IDIOMAS, url } from "@/lib/sitio";

export default function sitemap(): MetadataRoute.Sitemap {
  return IDIOMAS.map((l) => ({ url: url(l), lastModified: "2026-12-23", alternates: { languages: alternativas() } }));
}

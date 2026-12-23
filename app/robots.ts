import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/sitio";

/** Abierto a buscadores y a los asistentes de IA. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}

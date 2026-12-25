import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/supabase";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/auth/", "/library", "/profile", "/settings", "/login", "/register", "/reset-password", "/notifications"] }, sitemap: `${siteOrigin()}/sitemap.xml` };
}

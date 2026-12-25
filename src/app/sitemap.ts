import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/supabase";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/discover", "/movies", "/series", "/world", "/universes", "/explore", "/people", "/hidden-gems", "/time-machine", "/upcoming", "/watch-together", "/about", "/privacy", "/attribution"].map(path => ({ url: siteOrigin() + path }));
}

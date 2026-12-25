import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cache } from "react";
import { redirect } from "next/navigation";
import { z } from "zod";

const config = z.object({ url: z.url({ protocol: /^https$/ }), key: z.string().min(20) }).safeParse({
  url: process.env.NEXT_PUBLIC_SUPABASE_URL, key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
});
export const supabaseEnabled = config.success;

export async function supabase() {
  if (!config.success) return null;
  const store = await cookies();
  return createServerClient(config.data.url, config.data.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: updates => {
        try {
          updates.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch { /* The proxy writes refreshed cookies for read-only Server Components. */ }
      },
    },
  });
}

export const viewer = cache(async () => {
  const db = await supabase();
  if (!db) return null;
  const { data } = await db.auth.getClaims();
  const id = data?.claims.sub;
  return id ? { id, db } : null;
});

export async function requireViewer(next = "/profile") {
  const user = await viewer();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}

export function safeRedirect(value: unknown, fallback = "/profile") {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback;
  if ([...value].some(character => character.charCodeAt(0) < 32)) return fallback;
  const url = new URL(value, "https://cinehour.invalid");
  if (url.origin !== "https://cinehour.invalid" || url.pathname.startsWith("//")) return fallback;
  return url.pathname + url.search + url.hash;
}

export function siteOrigin() {
  const parsed = z.url({ protocol: /^https?$/ }).safeParse(process.env.NEXT_PUBLIC_SITE_URL);
  return parsed.success ? new URL(parsed.data).origin : "http://localhost:3000";
}

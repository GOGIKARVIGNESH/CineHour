import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { safeRedirect, siteOrigin, supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const db = await supabase();
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const token = params.get("token_hash");
  const type = z.enum(["email", "signup", "recovery", "email_change", "invite", "magiclink"]).safeParse(params.get("type"));
  const path = safeRedirect(params.get("next"), type.success && type.data === "recovery" ? "/reset-password?mode=update" : "/settings");
  const origin = siteOrigin();
  if (db && code && code.length <= 500) {
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(path, origin));
  }
  if (db && token && token.length <= 500 && type.success) {
    const { error } = await db.auth.verifyOtp({ token_hash: token, type: type.data });
    if (!error) return NextResponse.redirect(new URL(path, origin));
  }
  return NextResponse.redirect(new URL("/login?error=link", origin));
}

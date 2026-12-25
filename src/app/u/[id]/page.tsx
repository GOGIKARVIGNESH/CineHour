import { notFound } from "next/navigation";
import { z } from "zod";
import { PublicProfile } from "@/components/account";
import { supabase } from "@/lib/supabase";
import type { Profile } from "@/lib/library";

export const metadata = { title: "Cinema member", robots: { index: false, follow: false } };
export default async function UserProfile({ params }: { params: Promise<{ id: string }> }) {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const db = await supabase();
  const result = await db?.from("cinema_profiles").select("id,display_name,bio,is_public").eq("id", id.data).eq("is_public", true).maybeSingle();
  if (!result?.data) notFound();
  return <PublicProfile profile={result.data as Profile}/>;
}

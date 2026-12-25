import { redirect } from "next/navigation";
import { AccountForm } from "@/components/account";
import { safeRedirect, viewer } from "@/lib/supabase";
import type { Query } from "@/lib/recommend";

export const metadata = { title: "Sign in", robots: { index: false, follow: false } };
export default async function Login({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const next = safeRedirect(query.next);
  if (await viewer()) redirect(next === "/login" ? "/profile" : next);
  return <AccountForm mode="login" next={next} error={query.error === "link"}/>;
}

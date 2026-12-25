import { redirect } from "next/navigation";
import { AccountForm } from "@/components/account";
import type { Query } from "@/lib/recommend";
import { safeRedirect, viewer } from "@/lib/supabase";

export const metadata = { title: "Create account", robots: { index: false, follow: false } };
export default async function Register({ searchParams }: { searchParams: Promise<Query> }) {
  if (await viewer()) redirect("/settings");
  return <AccountForm mode="register" next={safeRedirect((await searchParams).next, "/settings")}/>;
}

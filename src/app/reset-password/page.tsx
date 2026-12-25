import { AccountForm } from "@/components/account";
import type { Query } from "@/lib/recommend";

export const metadata = { title: "Reset password", robots: { index: false, follow: false } };
export default async function Reset({ searchParams }: { searchParams: Promise<Query> }) {
  return <AccountForm mode={(await searchParams).mode === "update" ? "update" : "reset"} next="/profile"/>;
}

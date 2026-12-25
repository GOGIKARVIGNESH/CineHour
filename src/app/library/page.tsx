import { Library } from "@/components/library";
import type { Query } from "@/lib/recommend";

export const metadata = { title: "Your library", robots: { index: false, follow: false } };
export default async function LibraryPage({ searchParams }: { searchParams: Promise<Query> }) {
  return <Library tab="watchlist" query={await searchParams}/>;
}

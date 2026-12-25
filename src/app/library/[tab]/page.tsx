import { notFound } from "next/navigation";
import { Library, views, type LibraryView } from "@/components/library";
import type { Query } from "@/lib/recommend";

type Props = { params: Promise<{ tab: string }>; searchParams: Promise<Query> };
export const metadata = { title: "Your library", robots: { index: false, follow: false } };
export default async function LibraryTab({ params, searchParams }: Props) {
  const { tab } = await params;
  if (!Object.hasOwn(views, tab)) notFound();
  return <Library tab={tab as LibraryView} query={await searchParams}/>;
}

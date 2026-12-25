import { notFound } from "next/navigation";
import { Browse, browsePages } from "@/components/browse";
import type { Query } from "@/lib/recommend";

type Props = { params: Promise<{ catalogue: string }>; searchParams: Promise<Query> };
export async function generateMetadata({ params }: Props) {
  const { catalogue } = await params;
  const page = Object.hasOwn(browsePages, catalogue) ? browsePages[catalogue] : undefined;
  return page ? { title: page.title, description: page.description } : { title: "Page not found" };
}
export default async function CataloguePage({ params, searchParams }: Props) {
  const { catalogue } = await params;
  if (!Object.hasOwn(browsePages, catalogue)) notFound();
  return <Browse route={catalogue} query={await searchParams}/>;
}

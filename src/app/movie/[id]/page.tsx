import { TitleDetails, titleMetadata } from "@/components/details";
import type { Query } from "@/lib/recommend";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };
export async function generateMetadata({ params }: Props) { return titleMetadata("movie", (await params).id); }
export default async function Movie({ params, searchParams }: Props) {
  return <TitleDetails kind="movie" rawId={(await params).id} query={await searchParams}/>;
}

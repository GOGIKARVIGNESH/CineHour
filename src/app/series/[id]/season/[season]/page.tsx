import { SeasonView } from "@/components/episodes";
import type { Query } from "@/lib/recommend";

type Props = { params: Promise<{ id: string; season: string }>; searchParams: Promise<Query> };
export async function generateMetadata({ params }: Props) { return { title: `Season ${(await params).season}` }; }
export default async function Season({ params, searchParams }: Props) {
  const { id, season } = await params;
  return <SeasonView rawId={id} rawSeason={season} query={await searchParams}/>;
}

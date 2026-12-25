import { EpisodeView } from "@/components/episodes";
import type { Query } from "@/lib/recommend";

type Props = { params: Promise<{ id: string; season: string; episode: string }>; searchParams: Promise<Query> };
export async function generateMetadata({ params }: Props) { return { title: `Episode ${(await params).episode}` }; }
export default async function Episode({ params, searchParams }: Props) {
  const { id, season, episode } = await params;
  return <EpisodeView rawId={id} rawSeason={season} rawEpisode={episode} query={await searchParams}/>;
}

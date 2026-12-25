import { NextRequest, NextResponse } from "next/server";
import { tmdb } from "@/lib/tmdb";
import { requestLimit } from "@/lib/rate-limit";

const allowed = requestLimit(45, 30000);
export async function GET(request: NextRequest) {
  const region = request.nextUrl.searchParams.get("region") ?? "IN";
  const kind = request.nextUrl.searchParams.get("kind");
  if (!/^[A-Z]{2}$/.test(region) || (kind && kind !== "movie" && kind !== "tv" && kind !== "all")) {
    return NextResponse.json({ regions: [], providers: [] }, { status: 400 });
  }
  if (!allowed(request.headers)) return NextResponse.json({ regions: [], providers: [] }, { status: 429, headers: { "Retry-After": "30" } });
  const requests = kind === "movie" || kind === "tv" ? [tmdb.providers(kind, region)] :
    kind === "all" ? [tmdb.providers("movie", region), tmdb.providers("tv", region)] : [];
  const [supported, results] = await Promise.all([
    tmdb.watchRegions().catch(() => null), Promise.allSettled(requests),
  ]);
  const regions = supported?.results ?? [];
  const providers = [...new Map(results.flatMap(result => result.status === "fulfilled" ? result.value.results : [])
    .map(item => [item.provider_id, item])).values()];
  return NextResponse.json({ regions, providers }, { headers: {
    "Cache-Control": supported && results.every(result => result.status === "fulfilled") ? "public, max-age=1800" : "no-store",
  } });
}

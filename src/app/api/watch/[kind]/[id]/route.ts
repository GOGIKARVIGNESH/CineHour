import { NextRequest, NextResponse } from "next/server";
import { availabilityLink, CatalogueError, tmdb } from "@/lib/tmdb";
import { providerGroups, type WatchOptions } from "@/lib/watch";
import { requestLimit } from "@/lib/rate-limit";

const allowed = requestLimit(45, 30000);
const respond = (data: WatchOptions, status = 200) => NextResponse.json(data, {
  status, headers: { "Cache-Control": "private, no-store" },
});

export async function GET(request: NextRequest, { params }: { params: Promise<{ kind: string; id: string }> }) {
  const { kind, id } = await params;
  const region = request.nextUrl.searchParams.get("region") ?? "IN";
  if ((kind !== "movie" && kind !== "tv") || !/^\d{1,10}$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    return respond({ state: "unavailable" }, 404);
  }
  if (!/^[A-Z]{2}$/.test(region)) return respond({ state: "unsupported" }, 400);
  if (!allowed(request.headers)) return NextResponse.json({ state: "error" }, { status: 429, headers: { "Retry-After": "30" } });
  try {
    const { results } = await tmdb.availability(kind, Number(id));
    const listing = results[region];
    if (!listing) {
      const supported = await tmdb.watchRegions().catch(() => null);
      return respond({ state: supported && !supported.results.some(item => item.iso_3166_1 === region) ? "unsupported" : "empty" });
    }
    const groups = Object.fromEntries(providerGroups.flatMap(([key]) => {
      const rows = listing[key];
      return rows?.length ? [[key, [...new Map(rows.map(row => [row.provider_id, row])).values()]]] : [];
    }));
    return Object.keys(groups).length ? respond({ state: "available", groups, link: availabilityLink(listing.link, kind, Number(id), region) }) : respond({ state: "empty" });
  } catch (error) {
    if (error instanceof CatalogueError && error.reason !== "unavailable") return respond({ state: "unavailable" }, 503);
    return respond({ state: "error" }, 503);
  }
}

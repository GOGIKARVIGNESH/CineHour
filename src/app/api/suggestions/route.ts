import { NextRequest, NextResponse } from "next/server";
import { cinemaSearch, searchQuery } from "@/lib/search";
import { titlePath, yearOf } from "@/lib/catalogue";
import { requestLimit } from "@/lib/rate-limit";

const allowed = requestLimit(35, 30000);

export async function GET(request: NextRequest) {
  const query = searchQuery(request.nextUrl.searchParams.get("q"));
  if (query.length < 2) return NextResponse.json({ items: [] });
  if (!allowed(request.headers)) return NextResponse.json({ items: [] }, { status: 429, headers: { "Retry-After": "30" } });
  const kind = request.nextUrl.searchParams.get("type");
  const results = await cinemaSearch(query, 1, kind === "movie" || kind === "tv" ? kind : "multi");
  const items = [
    ...results.titles.slice(0, 5).map(title => ({
      label: title.name, description: [title.kind === "movie" ? "Movie" : "Series", yearOf(title.date)].filter(Boolean).join(" · "), href: titlePath(title.kind, title.id), image: title.poster,
    })),
    ...results.people.slice(0, 3).map(person => ({ label: person.name, description: "Person", href: `/person/${person.id}`, image: person.image })),
  ];
  return NextResponse.json({ items }, { headers: { "Cache-Control": results.fallback ? "public, max-age=10" : "public, max-age=45, s-maxage=90" } });
}

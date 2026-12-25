import { NextRequest, NextResponse } from "next/server";
import { cinemaSearch, searchQuery } from "@/lib/search";
import { titlePath, yearOf } from "@/lib/catalogue";

const buckets = new Map<string, { count: number; reset: number }>();

export async function GET(request: NextRequest) {
  const query = searchQuery(request.nextUrl.searchParams.get("q"));
  if (query.length < 2) return NextResponse.json({ items: [] });
  const now = Date.now();
  const ip = (request.headers.get("x-vercel-forwarded-for") ?? "local").split(",")[0].trim().slice(0, 64);
  if (buckets.size > 1500) {
    for (const [key, item] of buckets) if (item.reset <= now) buckets.delete(key);
    if (buckets.size > 1500) return NextResponse.json({ items: [] }, { status: 429, headers: { "Retry-After": "30" } });
  }
  const current = buckets.get(ip);
  if (current && current.reset > now) {
    if (current.count >= 35) return NextResponse.json({ items: [] }, { status: 429, headers: { "Retry-After": "30" } });
    current.count += 1;
  } else {
    buckets.set(ip, { count: 1, reset: now + 30000 });
  }
  const results = await cinemaSearch(query);
  const items = [
    ...results.titles.slice(0, 5).map(title => ({
      label: title.name, description: [title.kind === "movie" ? "Movie" : "Series", yearOf(title.date)].filter(Boolean).join(" · "), href: titlePath(title.kind, title.id),
    })),
    ...results.people.slice(0, 3).map(person => ({ label: person.name, description: "Person", href: `/person/${person.id}` })),
  ];
  return NextResponse.json({ items }, { headers: { "Cache-Control": results.fallback ? "public, max-age=10" : "public, max-age=45, s-maxage=90" } });
}

import "server-only";

export function requestLimit(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, { count: number; reset: number }>();
  return (headers: Headers) => {
    const now = Date.now();
    const source = process.env.VERCEL ? headers.get("x-vercel-forwarded-for") : undefined;
    const key = source?.split(",")[0].trim().slice(0, 64) || "local";
    if (buckets.size >= 1500) {
      for (const [id, bucket] of buckets) if (bucket.reset <= now) buckets.delete(id);
      if (buckets.size >= 1500 && !buckets.has(key)) return false;
    }
    const bucket = buckets.get(key);
    if (!bucket || bucket.reset <= now) {
      buckets.set(key, { count: 1, reset: now + windowMs });
      return true;
    }
    if (bucket.count >= maxRequests) return false;
    bucket.count++;
    return true;
  };
}

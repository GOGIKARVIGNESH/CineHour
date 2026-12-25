"use client";

import { useEffect, useState } from "react";
import { countries, providers, type Kind } from "@/lib/catalogue";
import type { WatchService } from "@/lib/watch";

export function ProviderFilters({ initialRegion, initialProvider, kind }: { initialRegion?: string; initialProvider?: number; kind?: Kind | "all" }) {
  const [region, setRegion] = useState(initialRegion ?? "");
  const [provider, setProvider] = useState(initialProvider ?? "");
  const [intent, load] = useState(Boolean(initialProvider));
  const [choices, setChoices] = useState<{ region: string; regions: Record<string, string>; providers: Record<number, string> }>();
  useEffect(() => {
    if (!intent) return;
    const request = new AbortController();
    fetch(`/api/watch-options?kind=${kind ?? "all"}&region=${region || "IN"}`, { signal: request.signal })
      .then(response => response.json()).then(result => {
        if (!request.signal.aborted) setChoices({
          region, regions: Object.fromEntries(result.regions?.map((item: { iso_3166_1: string; english_name: string }) => [item.iso_3166_1, item.english_name]) ?? []),
          providers: Object.fromEntries(result.providers?.map((item: WatchService) => [item.provider_id, item.provider_name]) ?? []),
        });
      }).catch(() => {});
    return () => request.abort();
  }, [kind, region, intent]);
  const live = choices?.region === region && Object.keys(choices.providers).length > 0 ? choices.providers : providers;
  const availableProviders: Record<string, string> = {
    ...live, ...(provider && !live[Number(provider)] ? { [provider]: providers[Number(provider)] ?? `Provider ${provider}` } : {}),
  };
  const displayProviders = Object.entries(availableProviders).sort(([, a], [, b]) => a.localeCompare(b));
  const regions = { ...countries, ...choices?.regions };
  return <>
    <label className="field">Streaming region<select name="region" value={region} onFocus={() => load(true)} onChange={event => {
      setRegion(event.target.value); setProvider(""); load(true);
    }}><option value="">India (default)</option>{!regions[region] && region && <option value={region}>{region}</option>}
      {Object.entries(regions).sort(([, a], [, b]) => a.localeCompare(b)).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
    </select></label>
    <label className="field">Streaming provider<select name="provider" value={provider} onFocus={() => load(true)} onChange={event => setProvider(event.target.value)}>
      <option value="">Any provider</option>{displayProviders.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
    </select></label>
  </>;
}

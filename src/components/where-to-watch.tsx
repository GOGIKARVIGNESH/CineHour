"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { Art } from "./art";
import { countries, type Kind } from "@/lib/catalogue";
import { providerGroups, type WatchOptions } from "@/lib/watch";

const messages = {
  empty: "No streaming options are listed in this region.",
  unavailable: "Provider information is unavailable for this title.",
  unsupported: "This region is outside the provider catalogue’s coverage.",
  error: "Couldn’t reach the provider catalogue.",
};

export function WhereToWatch({ kind, id, initialRegion }: { kind: Kind; id: number; initialRegion: string }) {
  const [region, setRegion] = useState(initialRegion);
  const [regions, setRegions] = useState(countries);
  const [attempt, retry] = useState(0);
  const [result, setResult] = useState<{ key: string; data: WatchOptions }>();
  const key = `${kind}/${id}/${region}/${attempt}`;
  const data = result?.key === key ? result.data : undefined;

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/watch-options", { signal: controller.signal }).then(response => response.json()).then(data => {
      if (Array.isArray(data.regions) && data.regions.length) {
        setRegions(Object.fromEntries(data.regions.map((row: { iso_3166_1: string; english_name: string }) => [row.iso_3166_1, row.english_name])));
      }
    }).catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/watch/${kind}/${id}?region=${region}`, { signal: controller.signal, cache: "no-store" })
      .then(response => response.json()).then((data: WatchOptions) => {
        if (!controller.signal.aborted) setResult({ key, data });
      }).catch(() => {
        if (!controller.signal.aborted) setResult({ key, data: { state: "error" } });
      });
    return () => controller.abort();
  }, [key, id, kind, region]);

  return <section className="watch-panel" id="where-to-watch" aria-labelledby="watch-heading">
    <div className="watch-heading">
      <h2 id="watch-heading">Where to watch</h2>
      <label className="watch-region"><span className="sr-only">Streaming region</span>
        <select value={region} onChange={event => {
          const value = event.target.value;
          setRegion(value);
          const url = new URL(window.location.href);
          url.searchParams.set("region", value);
          window.history.replaceState(null, "", url);
        }}>
          {!regions[region] && <option value={region}>{region}</option>}
          {Object.entries(regions).sort(([, a], [, b]) => a.localeCompare(b)).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </label>
    </div>
    <div className="watch-results" aria-live="polite" aria-busy={!data}>
      {!data ? <div className="watch-pending"><div className="skeleton"/><span>Checking streaming options…</span></div> :
        data.state === "available" ? <div className="watch-groups">{providerGroups.map(([key, label]) => data.groups?.[key]?.length ?
          <div key={key} className="watch-group"><h3>{label}</h3><ul>{data.groups[key]?.map(provider => <li key={provider.provider_id}>
            <Art path={provider.logo_path} alt="" sizes="28px"/><span>{provider.provider_name}</span>
          </li>)}</ul></div> : null)}</div> :
          <div className="watch-message"><p>{messages[data.state]}</p>
            {(data.state === "error" || data.state === "unavailable") && <button className="button secondary" type="button" onClick={() => retry(value => value + 1)}><RefreshCw size={14}/> Retry</button>}
          </div>}
    </div>
    <div className="watch-source">
      <span>Powered by <a href="https://www.justwatch.com/" rel="noreferrer">JustWatch</a> via TMDB</span>
      {data?.link && <a className="text-link" href={data.link} target="_blank" rel="noreferrer">Regional watch options <ArrowUpRight size={14}/></a>}
    </div>
  </section>;
}

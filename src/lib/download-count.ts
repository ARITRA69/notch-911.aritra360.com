import { useEffect, useState } from "react";
import { REPO_API } from "./links";

const CACHE_KEY = "gh-downloads";
const CACHE_TTL = 5 * 60 * 1000;

// The cached entry carries the time it was written so a long-lived tab
// re-fetches instead of pinning the first count it ever saw.
function readCache(): number | null {
  const raw = sessionStorage.getItem(CACHE_KEY);
  if (raw === null) return null;
  try {
    const { total, at } = JSON.parse(raw) as { total?: number; at?: number };
    if (typeof total !== "number" || typeof at !== "number") return null;
    return Date.now() - at < CACHE_TTL ? total : null;
  } catch {
    return null; // corrupt entry — treat as a miss and re-fetch
  }
}

// GitHub counts downloads per release asset — the total is the sum of
// download_count across every release's assets. Only DMGs fetched through
// GitHub Releases are counted; there is no other download channel anyway.
async function fetchTotal(): Promise<number | null> {
  const res = await fetch(`${REPO_API}/releases?per_page=100`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) return null;
  const releases: { assets?: { download_count?: number }[] }[] =
    await res.json();
  const total = releases
    .flatMap((r) => r.assets ?? [])
    .reduce((sum, a) => sum + (a.download_count ?? 0), 0);
  sessionStorage.setItem(CACHE_KEY, JSON.stringify({ total, at: Date.now() }));
  return total;
}

// Every download button on the page shows the same number — they mount
// together on a cold cache, so share one request instead of one each.
let inFlight: Promise<number | null> | null = null;

export function useDownloadCount(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const cached = readCache();
        if (cached !== null) {
          setCount(cached);
          return;
        }
        inFlight ??= fetchTotal().finally(() => {
          inFlight = null;
        });
        const total = await inFlight;
        if (!cancelled && total !== null) setCount(total);
      } catch {
        // rate-limited or offline — the button works without the count
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return count;
}

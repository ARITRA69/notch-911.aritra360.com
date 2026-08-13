"use client";

import { useEffect, useState } from "react";
import { formatCount } from "@/lib/format";
import { REPO_API } from "@/lib/links";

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
export function DownloadCount() {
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
        const res = await fetch(`${REPO_API}/releases?per_page=100`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return;
        const releases: { assets?: { download_count?: number }[] }[] =
          await res.json();
        const total = releases
          .flatMap((r) => r.assets ?? [])
          .reduce((sum, a) => sum + (a.download_count ?? 0), 0);
        if (!cancelled) {
          setCount(total);
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ total, at: Date.now() }),
          );
        }
      } catch {
        // rate-limited or offline — the badge simply doesn't render
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null || count === 0) return null;

  return (
    <li className="rounded-full border-2 border-ink bg-coral px-3 py-1 text-xs font-bold text-[#141414]">
      {formatCount(count)} downloads
    </li>
  );
}

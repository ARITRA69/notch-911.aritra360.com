"use client";

import { useEffect, useState } from "react";
import { formatCount } from "@/lib/format";
import { REPO_API } from "@/lib/links";

// GitHub counts downloads per release asset — the total is the sum of
// download_count across every release's assets. Only DMGs fetched through
// GitHub Releases are counted; there is no other download channel anyway.
export function DownloadCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const cached = sessionStorage.getItem("gh-downloads");
        if (cached !== null) {
          setCount(Number(cached));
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
          sessionStorage.setItem("gh-downloads", String(total));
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

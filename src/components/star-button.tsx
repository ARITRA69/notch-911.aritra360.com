"use client";

import { useEffect, useState } from "react";
import { formatCount } from "@/lib/format";
import { GITHUB_URL, REPO_API } from "@/lib/links";

export function StarButton() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const cached = sessionStorage.getItem("gh-stars");
        if (cached !== null) {
          setStars(Number(cached));
          return;
        }
        const res = await fetch(REPO_API, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return;
        const repo: { stargazers_count?: number } = await res.json();
        if (!cancelled && typeof repo.stargazers_count === "number") {
          setStars(repo.stargazers_count);
          sessionStorage.setItem("gh-stars", String(repo.stargazers_count));
        }
      } catch {
        // rate-limited or offline — the button works without the count
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener"
      className="inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-card px-6 py-3 font-bold shadow-hard transition-[transform,box-shadow] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-hard-sm active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="#ffc700"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        aria-hidden
        className="shrink-0 -translate-y-px"
      >
        <path d="M12 2.5l2.92 6.02 6.58.9-4.82 4.6 1.2 6.55L12 17.42l-5.88 3.15 1.2-6.55-4.82-4.6 6.58-.9L12 2.5z" />
      </svg>
      give it a star
      {stars !== null && stars > 0 && (
        <span className="rounded-md border-2 border-ink bg-yellow px-2 py-0.5 font-mono text-xs font-bold text-[#141414]">
          {formatCount(stars)}
        </span>
      )}
    </a>
  );
}

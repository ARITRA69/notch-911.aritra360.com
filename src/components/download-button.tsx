"use client";

import type { MouseEvent, ReactNode } from "react";
import { useDownloadCount } from "@/lib/download-count";
import { formatCount } from "@/lib/format";
import { DOWNLOAD_URL, LATEST_RELEASE_API } from "@/lib/links";

function AppleMark() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="shrink-0 -translate-y-px"
    >
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.031 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.702" />
    </svg>
  );
}

// The DMG asset name is versioned (notch-911-x.y.z.dmg), so there is no stable
// direct URL — resolve it from the latest-release API at click time and fall
// back to the releases page whenever that fails (rate limit, offline).
async function latestDmgUrl(): Promise<string | null> {
  const res = await fetch(LATEST_RELEASE_API, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) return null;
  const release: { assets?: { name?: string; browser_download_url?: string }[] } =
    await res.json();
  const dmg = release.assets?.find((a) => a.name?.endsWith(".dmg"));
  return dmg?.browser_download_url ?? null;
}

export function DownloadButton({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const count = useDownloadCount();

  const handleClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    let url: string | null = null;
    try {
      url = await latestDmgUrl();
    } catch {
      url = null;
    }
    window.location.assign(url ?? DOWNLOAD_URL);
  };

  return (
    <a
      href={DOWNLOAD_URL}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 ${className}`}
    >
      <AppleMark />
      {children}
      {count !== null && count > 0 && (
        <span
          title={`${count.toLocaleString("en-US")} downloads`}
          className="rounded-md border-2 border-ink bg-[#fffdf6] px-2 py-0.5 font-mono text-xs font-bold text-[#141414]"
        >
          {formatCount(count)}
        </span>
      )}
    </a>
  );
}

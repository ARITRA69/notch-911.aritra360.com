import { COFFEE_URL, GITHUB_URL, LICENSE_URL, RELEASES_URL } from "@/lib/links";

const links = [
  { href: GITHUB_URL, label: "github" },
  { href: RELEASES_URL, label: "releases" },
  { href: LICENSE_URL, label: "license" },
  { href: COFFEE_URL, label: "buy me a coffee" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-ink">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center text-sm text-muted">
        <nav aria-label="Footer" className="flex items-center gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener"
              className="rounded-md px-1.5 py-0.5 font-bold text-ink underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:bg-yellow hover:text-[#141414] hover:no-underline"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <p>notch-911 · MIT © 2026 Aritra Sarkar</p>
        <p className="max-w-md text-xs">
          no notch? the panel falls back to the top edge of the screen. the
          spirit survives.
        </p>
        <p className="max-w-md text-xs opacity-70">
          service marks belong to their respective owners and are used to
          identify the apps notch-911 talks to.
        </p>
      </div>
    </footer>
  );
}

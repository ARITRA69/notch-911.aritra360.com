import Image from "next/image";
import type { CSSProperties } from "react";
import { GITHUB_URL } from "@/lib/links";
import { DownloadButton } from "./download-button";
import { DownloadCount } from "./download-count";
import { StarButton } from "./star-button";

const stagger = (i: number) => ({ "--enter-i": i }) as CSSProperties;

const services = [
  { src: "/images/logo-claude.png", alt: "Claude Code", tilt: "-rotate-3" },
  { src: "/images/logo-openai.png", alt: "Codex", tilt: "rotate-2" },
  { src: "/images/logo-spotify.png", alt: "Spotify", tilt: "-rotate-2" },
  { src: "/images/logo-apple-music.png", alt: "Apple Music", tilt: "rotate-3" },
  {
    src: "/images/logo-youtube-music.png",
    alt: "YouTube Music",
    tilt: "-rotate-1",
  },
];

const badges = [
  { label: "free", color: "bg-mint" },
  { label: "MIT", color: "bg-lilac" },
  { label: "macOS 14+", color: "bg-yellow" },
];

function Asterisk({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="14"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M50 10v80M15.4 30l69.2 40M15.4 70l69.2-40" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-6 pt-16 pb-16 text-center md:pt-24 md:pb-28">
      <Asterisk className="animate-spin-slow absolute top-6 left-[3%] -z-10 hidden size-16 text-coral md:block lg:size-22" />
      <Asterisk className="absolute right-[6%] bottom-40 z-10 hidden size-12 rotate-12 text-yellow md:block" />

      <h1
        className="animate-enter mx-auto max-w-5xl text-5xl leading-[1.02] font-extrabold tracking-tight md:text-7xl lg:text-8xl"
        style={stagger(0)}
      >
        answer your agents{" "}
        <span className="mt-4 inline-block -rotate-1 rounded-lg border-2 border-ink bg-coral px-3 pb-1 text-[#141414] shadow-hard md:px-5">
          from the notch
        </span>
      </h1>

      <p
        className="animate-enter mx-auto mt-8 max-w-2xl text-lg text-muted md:text-xl"
        style={stagger(1)}
      >
        your agent is waiting. you don&rsquo;t have to be. claude code and codex
        prompts land in the notch — answer them without leaving the window
        you&rsquo;re in.
      </p>

      <div
        className="animate-enter mt-10 flex flex-wrap items-center justify-center gap-5"
        style={stagger(2)}
      >
        <DownloadButton className="rounded-lg border-2 border-ink bg-coral px-6 py-3 font-bold text-[#141414] shadow-hard transition-[transform,box-shadow] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-hard-sm active:translate-x-[5px] active:translate-y-[5px] active:shadow-none">
          Download for macOS
        </DownloadButton>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener"
          className="rounded-lg border-2 border-ink bg-card px-6 py-3 font-bold shadow-hard transition-[transform,box-shadow] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-hard-sm active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"
        >
          View on GitHub
        </a>
        <StarButton />
      </div>

      <div
        className="animate-enter mt-12 flex flex-col items-center gap-6"
        style={stagger(3)}
      >
        <ul className="flex items-center gap-4">
          {services.map((s) => (
            <li
              key={s.alt}
              className={`flex size-11 items-center justify-center rounded-md border-2 border-ink bg-card shadow-hard-sm ${s.tilt}`}
            >
              <Image
                src={s.src}
                alt={s.alt}
                title={s.alt}
                width={22}
                height={22}
              />
            </li>
          ))}
        </ul>
        <ul className="flex items-center gap-3">
          {badges.map((b) => (
            <li
              key={b.label}
              className={`rounded-full border-2 border-ink px-3 py-1 text-xs font-bold text-[#141414] ${b.color}`}
            >
              {b.label}
            </li>
          ))}
          <DownloadCount />
        </ul>
      </div>

      <div className="animate-enter mt-14 md:mt-20" style={stagger(4)}>
        <Image
          src="/images/hero-macbook.png"
          alt="notch-911 running on a MacBook Pro: a prompt hanging from the notch with the status window behind it"
          width={1448}
          height={1086}
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="mx-auto w-full max-w-4xl rounded-lg border-2 border-ink shadow-hard-lg"
        />
      </div>
    </section>
  );
}

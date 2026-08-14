import Image from "next/image";
import { COFFEE_URL } from "@/lib/links";

function Cup({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M8.4 3.4c2.4-.8 4.8-.8 7.2 0" />
      <rect x="4.6" y="5.4" width="14.8" height="3.4" rx="1.7" />
      <path d="M6.4 10.2h11.2l-1 9.1a2.1 2.1 0 0 1-2.1 1.9H9.5a2.1 2.1 0 0 1-2.1-1.9z" />
      <path d="M7.1 14.4c1.6.9 3.2.9 4.8 0s3.2-.9 4.8 0" strokeWidth="1.5" />
    </svg>
  );
}

export function Coffee() {
  return (
    <section
      id="coffee"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pb-16 md:pb-24"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-lg border-2 border-ink bg-card p-6 text-center shadow-hard md:flex-row md:gap-12 md:p-10 md:text-left">
        <div className="flex-1">
          <h2 className="text-3xl leading-tight font-extrabold tracking-tight md:text-4xl">
            buy me a{" "}
            <span className="inline-block -rotate-1 rounded-md border-2 border-ink bg-yellow px-2 pb-0.5 text-[#141414] shadow-hard-sm">
              coffee
            </span>
          </h2>
          <p className="mt-5 text-muted">
            notch-911 is free and stays free. if it saved you a trip back to the
            terminal, one coffee is a fair trade.
          </p>
          <div className="mt-7 flex justify-center md:justify-start">
            <a
              href={COFFEE_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2.5 rounded-lg border-2 border-ink bg-yellow px-6 py-3 font-bold text-[#141414] shadow-hard transition-[transform,box-shadow] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-hard-sm active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"
            >
              <Cup className="size-5 shrink-0" />
              buymeacoffee.com/aritra
            </a>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center gap-3">
          <div className="rounded-lg border-2 border-ink bg-[#fffdf6] p-3 shadow-hard-sm">
            <Image
              src="/images/buy-me-a-coffee-qr.svg"
              alt="QR code linking to buymeacoffee.com/aritra"
              width={176}
              height={176}
              unoptimized
              className="size-40 md:size-44"
            />
          </div>
          <p className="text-xs text-muted">or scan it with your phone</p>
        </div>
      </div>
    </section>
  );
}

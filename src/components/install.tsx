import { CopyBlock } from "./copy-block";
import { DownloadButton } from "./download-button";

export function Install() {
  return (
    <section
      id="install"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16 md:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl leading-tight font-extrabold tracking-tight md:text-5xl">
          install — and two{" "}
          <span className="inline-block rotate-1 rounded-md border-2 border-ink bg-yellow px-2 pb-0.5 text-[#141414] shadow-hard-sm">
            honest
          </span>{" "}
          caveats
        </h2>
        <p className="mt-5 text-muted md:text-lg">
          download the DMG, drag notch-911 into applications. there&rsquo;s no
          paid apple developer account behind this app — two things worth
          knowing up front.
        </p>
        <div className="mt-8">
          <DownloadButton className="rounded-lg border-2 border-ink bg-coral px-6 py-3 font-bold text-[#141414] shadow-hard transition-[transform,box-shadow] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-hard-sm active:translate-x-[5px] active:translate-y-[5px] active:shadow-none">
            Download for macOS
          </DownloadButton>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
        <article className="flex flex-col gap-4 rounded-lg border-2 border-ink bg-card p-6 shadow-hard md:p-8">
          <h3 className="text-lg font-bold">
            macOS will refuse to open it at first.
          </h3>
          <p className="text-sm text-muted">
            gatekeeper blocks unsigned apps with a claim that the app
            &ldquo;is damaged&rdquo;. it isn&rsquo;t — it just carries the
            quarantine flag every downloaded file gets. remove it once:
          </p>
          <CopyBlock command="xattr -dr com.apple.quarantine /Applications/notch-911.app" />
        </article>

        <article className="flex flex-col gap-4 rounded-lg border-2 border-ink bg-card p-6 shadow-hard md:p-8">
          <h3 className="text-lg font-bold">
            accessibility needs re-granting after each update.
          </h3>
          <p className="text-sm text-muted">
            macOS ties the accessibility permission (used for direct codex
            answers) to the code signature, and an unsigned app has no stable
            identity across versions. the fix:{" "}
            <span className="font-bold text-ink">
              system settings → privacy &amp; security → accessibility
            </span>
            , remove notch-911 with −, add it back with +.
          </p>
        </article>
      </div>
    </section>
  );
}

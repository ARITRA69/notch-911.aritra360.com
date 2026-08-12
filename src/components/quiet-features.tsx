import Image from "next/image";

const features = [
  {
    title: "now playing",
    body: "artwork and transport controls for spotify, apple music and youtube music.",
    shadow: "shadow-hard-coral",
  },
  {
    title: "file shelf",
    body: "drag files in from anywhere, drag them back out later. nine slots, copies not references.",
    shadow: "shadow-hard-yellow",
  },
  {
    title: "clipboard history",
    body: "the last 30 things you copied, one ⇧⌘V away. anything marked confidential is never captured.",
    shadow: "shadow-hard-lilac",
  },
];

export function QuietFeatures() {
  return (
    <section
      id="features"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16 md:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl leading-tight font-extrabold tracking-tight md:text-5xl">
          while nothing is{" "}
          <span className="inline-block -rotate-1 rounded-md border-2 border-ink bg-coral px-2 pb-0.5 text-[#141414] shadow-hard-sm">
            asking
          </span>
        </h2>
        <p className="mt-5 text-muted md:text-lg">
          the surface doesn&rsquo;t go dark between prompts. it keeps three
          quiet things.
        </p>
      </div>

      <figure className="mt-12 text-center">
        <Image
          src="/images/notch-media-shelf.png"
          alt="The expanded notch with Spotify playing on the left and the file shelf on the right"
          width={1157}
          height={557}
          sizes="(max-width: 1024px) 100vw, 768px"
          className="mx-auto w-full max-w-3xl rounded-lg border-2 border-ink shadow-hard-lg"
        />
        <figcaption className="mt-5 text-sm text-muted">
          nothing waiting on you: now playing on the left, the shelf on the
          right, both agents connected.
        </figcaption>
      </figure>

      <ul className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
        {features.map((f) => (
          <li
            key={f.title}
            className={`rounded-lg border-2 border-ink bg-card p-6 ${f.shadow}`}
          >
            <h3 className="text-lg font-bold">{f.title}</h3>
            <p className="mt-2.5 text-sm text-muted">{f.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

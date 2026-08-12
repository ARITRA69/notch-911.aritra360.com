import Image from "next/image";

const claude = { src: "/images/logo-claude.png", alt: "Claude Code" };
const codex = { src: "/images/logo-openai.png", alt: "Codex" };

const shapes = [
  {
    title: "allow / deny",
    body: "permission requests, settled with one keystroke either way.",
    agents: [claude, codex],
    shadow: "shadow-hard-coral",
  },
  {
    title: "selects + other",
    body: "multiple choice, with an escape hatch for an answer of your own.",
    agents: [claude],
    shadow: "shadow-hard-yellow",
  },
  {
    title: "selects + text fields",
    body: "full forms — single-select, multi-select and free text, mixed.",
    agents: [claude],
    shadow: "shadow-hard-lilac",
  },
  {
    title: "free text",
    body: "the agent stops, you type, it carries on with your answer.",
    agents: [claude, codex],
    shadow: "shadow-hard-mint",
  },
];

const manners = ["keyboard-first", "no focus stealing", "floats above fullscreen"];

export function AgentPrompts() {
  return (
    <section
      id="prompts"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16 md:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl leading-tight font-extrabold tracking-tight md:text-5xl">
          everything they can{" "}
          <span className="inline-block rotate-1 rounded-md border-2 border-ink bg-yellow px-2 pb-0.5 text-[#141414] shadow-hard-sm">
            ask you
          </span>
        </h2>
        <p className="mt-5 text-muted md:text-lg">
          a hook fires, the notch opens, you answer, the agent unblocks.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shapes.map((shape) => (
          <li
            key={shape.title}
            className={`flex flex-col gap-3 rounded-lg border-2 border-ink bg-card p-6 ${shape.shadow}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold">{shape.title}</h3>
              <span className="flex shrink-0 items-center gap-1.5">
                {shape.agents.map((agent) => (
                  <Image
                    key={agent.alt}
                    src={agent.src}
                    alt={agent.alt}
                    title={agent.alt}
                    width={16}
                    height={16}
                  />
                ))}
              </span>
            </div>
            <p className="text-sm text-muted">{shape.body}</p>
          </li>
        ))}
      </ul>

      <figure className="mt-14 text-center">
        <Image
          src="/images/multiple-choice-form.png"
          alt="An Elicitation form in the notch: a single-select Deploy target group and a multi-select Pre-deploy checks group, each option bound to a Command-number shortcut"
          width={1093}
          height={922}
          sizes="(max-width: 768px) 100vw, 640px"
          className="mx-auto w-full max-w-xl rounded-lg border-2 border-ink shadow-hard-lg"
        />
        <figcaption className="mt-5 text-sm text-muted">
          a form hanging from the notch — every option on its own ⌘-number.
        </figcaption>
      </figure>

      <ul className="mt-12 flex flex-wrap items-center justify-center gap-3">
        {manners.map((m) => (
          <li
            key={m}
            className="rounded-md border-2 border-ink bg-card px-3 py-1 text-sm font-bold shadow-hard-sm"
          >
            {m}
          </li>
        ))}
      </ul>
    </section>
  );
}

import { AgentPrompts } from "@/components/agent-prompts";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Install } from "@/components/install";
import { Nav } from "@/components/nav";
import { QuietFeatures } from "@/components/quiet-features";

export default function Home() {
  return (
    <div id="top" className="flex w-full flex-1 flex-col">
      <Nav />
      <main>
        <Hero />
        <AgentPrompts />
        <QuietFeatures />
        <Install />
      </main>
      <Footer />
    </div>
  );
}

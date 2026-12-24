import {
  BookOpen,
  Bot,
  Database,
  LayoutTemplate,
  Layers,
  MousePointerClick,
  Plug,
  Puzzle,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { aboutBio, aboutCards } from "@/data/portfolio";

import { Reveal, ResumeButton, Section } from "./shared";

const iconMap: Record<string, LucideIcon> = {
  layers: Layers,
  layout: LayoutTemplate,
  server: Server,
  plug: Plug,
  database: Database,
  pointer: MousePointerClick,
  sparkles: Sparkles,
  bot: Bot,
  puzzle: Puzzle,
  book: BookOpen,
};

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Beyond the Code"
      subtitle="Passionate about technology, innovation, and solving real-world problems."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="card-surface p-6 sm:p-8">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {aboutBio.map((p, i) => (
              <p key={i} className={i === 0 ? "text-foreground" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <ResumeButton className="mt-8" />
        </Reveal>

        <div className="grid grid-cols-2 gap-3">
          {aboutCards.map((c, i) => {
            const Icon = iconMap[c.icon] ?? Sparkles;
            return (
              <Reveal key={c.title} delay={i * 0.04} className="card-surface group p-4 hover:-translate-y-1">
                <Icon aria-hidden="true" className="size-5 text-primary transition-colors group-hover:text-cyan" />
                <h3 className="mt-3 text-sm font-semibold">{c.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{c.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

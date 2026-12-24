import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";

import { aiCapabilities, skillCategories, skills, type SkillCategory } from "@/data/skills";
import { cn } from "@/lib/utils";

import { Reveal, Section } from "./shared";
import { TechIcon } from "./TechIcon";

type Filter = "All" | SkillCategory;

function SkillCard({ name, ai }: { name: string; ai?: boolean }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "card-surface group flex items-center gap-3 p-4 hover:-translate-y-1",
        ai && "hover:border-cyan",
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface">
        <TechIcon
          name={name}
          className={cn("size-5 text-muted-foreground transition-colors", ai ? "group-hover:text-cyan" : "group-hover:text-primary")}
        />
      </span>
      <span className="min-w-0 text-sm font-medium">{name}</span>
    </motion.li>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>("All");
  const tabs: { id: Filter; label: string }[] = [
    { id: "All", label: "All" },
    ...skillCategories.map((c) => ({ id: c.id as Filter, label: c.id })),
  ];
  const visible = skillCategories.filter((c) => c.id !== "AI Tools" && (filter === "All" || filter === c.id));
  const showAi = filter === "All" || filter === "AI Tools";

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="My Technical Arsenal"
      subtitle="Technologies and tools I use to turn ideas into reliable applications."
    >
      <div role="tablist" aria-label="Skill categories" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={filter === t.id}
            onClick={() => setFilter(t.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              filter === t.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {visible.map((cat) => (
          <div key={cat.id}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{cat.label}</h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {skills
                  .filter((s) => s.category === cat.id)
                  .map((s) => (
                    <SkillCard key={s.name} name={s.name} />
                  ))}
              </AnimatePresence>
            </ul>
          </div>
        ))}

        {showAi ? (
          <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-cyan/15 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -left-24 size-72 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">AI Tools</p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">AI-Powered Development Toolkit</h3>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Exploring modern AI technologies to enhance development, productivity, and problem-solving.
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {skills
                  .filter((s) => s.category === "AI Tools")
                  .map((s) => (
                    <SkillCard key={s.name} name={s.name} ai />
                  ))}
              </ul>
              <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {aiCapabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-cyan" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <TechIcon name="Gemini API" className="size-4 text-cyan" /> Gemini API in practice
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    DevHire AI integrates the Gemini API to power its career development modules, including the
                    Resume Builder, ATS Checker and Mock Interview.
                  </p>
                  <a href="#projects" className="mt-3 inline-block text-sm text-primary underline-offset-4 hover:underline">
                    See DevHire AI
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}

import { Briefcase, ChevronDown } from "lucide-react";
import { useState } from "react";

import { experience, type Experience as ExperienceItem } from "@/data/experience";
import { cn } from "@/lib/utils";

import { Chip, Reveal, Section } from "./shared";
import { TechIcon } from "./TechIcon";

const PREVIEW = 3;

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const total = item.roles.reduce((n, r) => n + r.responsibilities.length, 0);
  const canExpand = item.secondary ? false : total > PREVIEW * item.roles.length;
  const [open, setOpen] = useState(false);
  const panelId = `exp-panel-${index}`;

  return (
    <li className="relative pl-10 sm:pl-14">
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-0 top-6 flex size-8 items-center justify-center rounded-full border bg-background sm:left-2",
          item.current ? "border-primary text-primary shadow-glow" : "border-border text-muted-foreground",
        )}
      >
        <Briefcase className="size-3.5" />
      </span>
      <Reveal>
        <article
          className={cn(
            "card-surface p-5 sm:p-7",
            item.current && "border-primary/60",
            item.secondary && "bg-surface",
          )}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className={cn("font-bold", item.secondary ? "text-lg" : "text-xl sm:text-2xl")}>{item.company}</h3>
            {item.current ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 font-mono text-[11px] text-success">
                <span className="size-1.5 rounded-full bg-success animate-pulse-dot" aria-hidden="true" />
                Currently Working
              </span>
            ) : null}
          </div>

          <div id={panelId} className={cn("mt-4 grid gap-6", item.roles.length > 1 && "md:grid-cols-2")}>
            {item.roles.map((role) => {
              const list = open || !canExpand ? role.responsibilities : role.responsibilities.slice(0, PREVIEW);
              return (
                <div key={role.title}>
                  <p className="font-semibold text-foreground">{role.title}</p>
                  <p className="mt-0.5 font-mono text-xs text-cyan">{role.duration}</p>
                  {role.description ? (
                    <p className="mt-3 text-sm text-muted-foreground">{role.description}</p>
                  ) : null}
                  {list.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {list.map((r) => (
                        <li key={r} className="flex gap-2.5 text-sm text-muted-foreground">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </div>

          {canExpand ? (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              {open ? "Collapse" : `Expand all ${total} responsibilities`}
              <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform", open && "rotate-180")} />
            </button>
          ) : null}

          {item.tech.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {item.tech.map((t) => (
                <li key={t}>
                  <Chip>
                    <TechIcon name={t} className="size-3" />
                    {t}
                  </Chip>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      </Reveal>
    </li>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="My Professional Journey"
      subtitle="Practical experience, continuous learning, and real-world software development."
      className="bg-surface/50"
    >
      <ol className="relative space-y-6">
        <span aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-px bg-border sm:left-6" />
        {experience.map((item, i) => (
          <ExperienceCard key={item.company} item={item} index={i} />
        ))}
      </ol>
    </Section>
  );
}

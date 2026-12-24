import { ArrowUpRight, Images } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

import { BrowserFrame, PhoneFrame } from "./DeviceMockup";
import { Chip } from "./shared";
import { TechIcon } from "./TechIcon";

/** Shown when a project has no real screenshots yet: branding only, no invented interface. */
export function TitleCover({ project }: { project: Project }) {
  return (
    <div className="relative flex aspect-video flex-col items-center justify-center gap-3 overflow-hidden bg-background p-6 text-center">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{ background: `radial-gradient(circle at 30% 20%, ${project.tone[0]}, transparent 55%), radial-gradient(circle at 80% 90%, ${project.tone[1]}, transparent 55%)` }}
      />
      <p className="relative font-display text-3xl font-bold sm:text-4xl">{project.title}</p>
      <p className="relative max-w-xs text-xs text-muted-foreground">{project.category}</p>
      <p className="relative rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-[10px] text-muted-foreground">
        Illustrative cover · screenshots coming soon
      </p>
    </div>
  );
}

export function ProjectLinks({ project, size = "sm" }: { project: Project; size?: "sm" | "default" }) {
  return (
    <>
      {project.live ? (
        <Button asChild size={size}>
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            Live Demo <ArrowUpRight aria-hidden="true" />
            <span className="sr-only"> of {project.title} (opens in a new tab)</span>
          </a>
        </Button>
      ) : null}
      {project.repo ? (
        <Button asChild size={size} variant="outline">
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            <SiGithub aria-hidden="true" /> Source Code
            <span className="sr-only"> of {project.title} (opens in a new tab)</span>
          </a>
        </Button>
      ) : null}
    </>
  );
}

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const mobile = project.shots.find((s) => s.mobile);
  // The frame shows the project name, never the raw deployment domain.
  const label = project.slug;

  return (
    <article className={cn("card-surface group flex h-full flex-col overflow-hidden", project.flagship && "border-primary/60")}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View details of ${project.title}`}
        className="relative block w-full overflow-hidden p-5 pb-0 text-left sm:p-7 sm:pb-0"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25 transition-opacity group-hover:opacity-40"
          style={{ background: `linear-gradient(135deg, ${project.tone[0]}, ${project.tone[1]})` }}
        />
        <div className="relative">
          <BrowserFrame label={label} className="rounded-b-none border-b-0">
            {project.cover ? (
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.cover}
                  alt={project.shots[0]?.alt ?? `${project.title} screenshot`}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ) : (
              <TitleCover project={project} />
            )}
          </BrowserFrame>
          {mobile ? (
            <PhoneFrame className="absolute -bottom-2 right-3 w-[17%] min-w-14 sm:right-5">
              <img
                src={mobile.src}
                alt={mobile.alt}
                width={780}
                height={1688}
                loading="lazy"
                decoding="async"
                className="aspect-[9/17] w-full object-cover object-top"
              />
            </PhoneFrame>
          ) : null}
        </div>
      </button>

      <div className="flex flex-1 flex-col border-t border-border p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          {project.flagship ? (
            <span className="rounded-full bg-gradient-brand px-2.5 py-1 font-mono text-[11px] font-medium text-primary-foreground">
              Flagship
            </span>
          ) : null}
          <Chip>{project.type}</Chip>
          {project.status ? <Chip className="text-success">{project.status}</Chip> : null}
        </div>
        <h3 className="mt-4 text-2xl font-bold">{project.title}</h3>
        <p className="mt-1 font-mono text-xs text-cyan">{project.category}</p>
        {project.meta ? <p className="mt-1 text-xs text-muted-foreground">{project.meta}</p> : null}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((t) => (
            <li key={t}>
              <Chip>
                <TechIcon name={t} className="size-3" />
                {t}
              </Chip>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <ProjectLinks project={project} />
          <Button size="sm" variant="ghost" onClick={onOpen}>
            <Images aria-hidden="true" /> View Details
          </Button>
        </div>
      </div>
    </article>
  );
}

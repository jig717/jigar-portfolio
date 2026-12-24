import { Check } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/data/projects";

import { ProjectLinks, TitleCover } from "./ProjectCard";
import { ProjectGallery } from "./ProjectGallery";
import { Chip } from "./shared";
import { TechIcon } from "./TechIcon";

export function ProjectDetails({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      {project ? (
        <DialogContent className="max-h-[92svh] w-[calc(100%-1.5rem)] max-w-5xl gap-6 overflow-y-auto rounded-2xl border-border bg-card p-5 sm:p-8">
          <div className="pr-8">
            <p className="font-mono text-xs text-cyan">{project.category}</p>
            <DialogTitle className="mt-1 font-display text-3xl font-bold">{project.title}</DialogTitle>
            <DialogDescription className="mt-1 text-sm text-muted-foreground">
              {project.type}
              {project.meta ? ` · ${project.meta}` : ""}
              {project.status ? ` · ${project.status}` : ""}
            </DialogDescription>
          </div>

          {project.shots.length > 0 ? (
            <ProjectGallery shots={project.shots} title={project.title} />
          ) : (
            <div className="overflow-hidden rounded-xl border border-border">
              <TitleCover project={project} />
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Overview</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description} {project.overview}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Problem</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Development approach</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.approach}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Technology stack</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t}>
                      <Chip>
                        <TechIcon name={t} className="size-3" />
                        {t}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Key features</h4>
              <ul className="mt-3 space-y-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <ProjectLinks project={project} size="default" />
              </div>
            </div>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}

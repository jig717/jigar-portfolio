import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { projectFilters, projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

import { ProjectCard } from "./ProjectCard";
import { ProjectDetails } from "./ProjectDetails";
import { Section } from "./shared";

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All Projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = projects.filter((p) => filter === "All Projects" || p.filters.includes(filter));

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="From Ideas to Reality"
      subtitle="A collection of applications built with modern technologies, thoughtful design, and real-world problem-solving."
    >
      <div role="tablist" aria-label="Project categories" className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f}
            role="tab"
            type="button"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              filter === f
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={p} onOpen={() => setSelected(p)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <ProjectDetails project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}

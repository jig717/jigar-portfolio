import { Award, ExternalLink, GraduationCap, Trophy, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { achievements, certifications, education } from "@/data/education";

import { Reveal, Section } from "./shared";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic Foundation" className="bg-surface/50">
      <ol className="grid gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <li key={e.degree}>
            <Reveal delay={i * 0.08} className="card-surface h-full p-6 sm:p-8">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                <GraduationCap aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{e.degree}</h3>
              <p className="mt-1 text-muted-foreground">{e.institution}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <p className="font-mono text-xs text-cyan">{e.duration}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  GPA <span className="text-base font-semibold text-foreground">{e.gpa}</span>
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section eyebrow="Certifications" title="Continuous Learning">
      <ul className="grid gap-6 md:grid-cols-3">
        {certifications.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={i * 0.08} className="card-surface flex h-full flex-col p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-cyan">
                <Award aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {c.issuer}
                {c.platform ? ` · ${c.platform}` : ""}
              </p>
              <p className="mt-auto pt-5 font-mono text-xs text-cyan">{c.date}</p>
              {c.url ? (
                <Button asChild size="sm" variant="outline" className="mt-4 self-start">
                  <a href={c.url} target="_blank" rel="noopener noreferrer">
                    View Certificate <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section eyebrow="Achievements & Volunteering" title="Beyond Academics" className="bg-surface/50">
      <ul className="grid gap-6 md:grid-cols-2">
        {achievements.map((a, i) => {
          const Icon = a.icon === "trophy" ? Trophy : Users;
          return (
            <li key={a.title}>
              <Reveal delay={i * 0.08} className="card-surface h-full p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold">{a.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {a.organization} · <span className="font-mono text-xs text-cyan">{a.date}</span>
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

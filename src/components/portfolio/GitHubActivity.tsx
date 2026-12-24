import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { personal } from "@/data/portfolio";

import { Reveal, Section } from "./shared";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
};
type Profile = { name: string | null; bio: string | null; public_repos: number; avatar_url: string };

// Repositories behind the featured projects come first.
const FEATURED = ["devhire-ai", "PlotPerfect", "PlotPerfect-frontend", "PlotPerfect-backend"];

async function fetchGitHub(): Promise<{ profile: Profile; repos: Repo[] }> {
  const base = `https://api.github.com/users/${personal.githubUser}`;
  const [p, r] = await Promise.all([fetch(base), fetch(`${base}/repos?per_page=100&sort=pushed`)]);
  if (!p.ok || !r.ok) throw new Error("GitHub is unavailable");
  const profile = (await p.json()) as Profile;
  const repos = ((await r.json()) as Repo[]).filter((repo) => !repo.fork);
  repos.sort((a, b) => {
    const fa = FEATURED.indexOf(a.name);
    const fb = FEATURED.indexOf(b.name);
    if (fa !== -1 || fb !== -1) return (fa === -1 ? 99 : fa) - (fb === -1 ? 99 : fb);
    return b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at);
  });
  return { profile, repos: repos.slice(0, 6) };
}

export function GitHubActivity() {
  // Browser-only, optional data: the section falls back to a plain profile link.
  const { data, isPending, isError } = useQuery({
    queryKey: ["github", personal.githubUser],
    queryFn: fetchGitHub,
    staleTime: 1000 * 60 * 30,
    retry: false,
  });

  return (
    <Section eyebrow="GitHub" title="Code in Action" subtitle="Public repositories, straight from GitHub." className="bg-surface/50">
      <Reveal className="card-surface mb-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          {data ? (
            <img src={data.profile.avatar_url} alt="" width={56} height={56} loading="lazy" className="size-14 shrink-0 rounded-2xl border border-border" />
          ) : (
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface">
              <SiGithub aria-hidden="true" className="size-6" />
            </span>
          )}
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold">@{personal.githubUser}</p>
            <p className="text-sm text-muted-foreground">
              {data ? `${data.profile.bio ?? personal.title} · ${data.profile.public_repos} public repositories` : personal.title}
            </p>
          </div>
        </div>
        <Button asChild className="shrink-0">
          <a href={personal.github} target="_blank" rel="noopener noreferrer">
            <SiGithub aria-hidden="true" /> View GitHub Profile
          </a>
        </Button>
      </Reveal>

      {isPending ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading repositories">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="h-36 animate-pulse rounded-2xl border border-border bg-card" />
          ))}
        </ul>
      ) : isError || !data ? (
        <p className="text-sm text-muted-foreground">
          Repositories could not be loaded right now. You can browse them on{" "}
          <a className="text-primary underline underline-offset-4" href={personal.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.repos.map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface group flex h-full flex-col p-5 hover:-translate-y-1"
              >
                <p className="flex items-center justify-between gap-2 font-mono text-sm font-medium">
                  <span className="truncate">{repo.name}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                </p>
                {repo.description ? (
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{repo.description}</p>
                ) : null}
                <p className="mt-auto flex items-center gap-4 pt-4 font-mono text-xs text-muted-foreground">
                  {repo.language ? (
                    <span className="flex items-center gap-1.5">
                      <span aria-hidden="true" className="size-2 rounded-full bg-cyan" />
                      {repo.language}
                    </span>
                  ) : null}
                  <span className="flex items-center gap-1">
                    <Star aria-hidden="true" className="size-3" />
                    {repo.stargazers_count}
                    <span className="sr-only"> stars</span>
                  </span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

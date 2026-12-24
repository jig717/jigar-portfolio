import { useEffect, useRef, useState, type ReactNode } from "react";

import { certifications, education } from "@/data/education";
import { experience } from "@/data/experience";
import { personal } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

import { Reveal, Section } from "./shared";

const names = (cat: string) => skills.filter((s) => s.category === cat).map((s) => s.name);
const stack = ["React.js", "Node.js", "Express.js", "MongoDB", "Next.js", "TypeScript"];
const aiTools = ["ChatGPT", "Claude", "DeepSeek", "GitHub Copilot", "Google Gemini"];
const interests = ["Web Development", "Software Engineering", "Artificial Intelligence", "Interactive Web Experiences", "Problem Solving"];

const K = ({ children }: { children: ReactNode }) => <span className="text-foreground">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-cyan">"{children}"</span>;
const Arr = ({ items }: { items: readonly string[] }) => (
  <>
    [
    {items.map((it, i) => (
      <span key={it}>
        {"\n    "}
        <S>{it}</S>
        {i < items.length - 1 ? "," : ""}
      </span>
    ))}
    {"\n  "}]
  </>
);

function DeveloperObject() {
  return (
    <pre className="whitespace-pre-wrap break-words text-muted-foreground">
      <span className="text-primary">const</span> <K>developer</K> = {"{\n  "}
      <K>name</K>: <S>{personal.name}</S>,{"\n  "}
      <K>role</K>: <S>{personal.title}</S>,{"\n  "}
      <K>education</K>: <S>B.E. Computer Engineering</S>,{"\n  "}
      <K>stack</K>: <Arr items={stack} />,{"\n  "}
      <K>aiTools</K>: <Arr items={aiTools} />,{"\n  "}
      <K>interests</K>: <Arr items={interests} />,{"\n  "}
      <K>projects</K>: <Arr items={projects.map((p) => p.title)} />,{"\n  "}
      <K>openToWork</K>: <span className="text-primary">true</span>,{"\n  "}
      <K>contact</K>: {"{\n    "}
      <K>email</K>: <S>{personal.email}</S>,{"\n    "}
      <K>phone</K>: <S>{personal.phoneE164}</S>,{"\n    "}
      <K>github</K>: <S>{personal.github}</S>,{"\n    "}
      <K>linkedin</K>: <S>{personal.linkedin}</S>
      {"\n  }\n};"}
    </pre>
  );
}

export const terminalCommands = [
  "help", "about", "skills", "ai-tools", "projects", "experience", "education",
  "certifications", "contact", "github", "resume", "clear",
] as const;

/** Text answer for a command, or null when the command is unknown. */
export function runCommand(raw: string): string | null {
  switch (raw.trim().toLowerCase()) {
    case "help":
      return `Available commands:\n  ${terminalCommands.join("  ")}`;
    case "about":
      return `${personal.name} — ${personal.title}\n${personal.tagline}`;
    case "skills":
      return [
        `Frontend:   ${names("Frontend").join(", ")}`,
        `Interactive: ${names("Interactive").join(", ")}`,
        `Backend:    ${names("Backend").join(", ")}`,
        `Databases:  ${names("Databases").join(", ")}`,
        `Tools:      ${names("Tools").join(", ")}`,
      ].join("\n");
    case "ai-tools":
      return aiTools.join(", ");
    case "projects":
      return projects.map((p, i) => `${i + 1}. ${p.title} — ${p.category}`).join("\n");
    case "experience":
      return experience
        .map((e) => e.roles.map((r) => `${r.duration.padEnd(26)} ${r.title}, ${e.company}`).join("\n"))
        .join("\n");
    case "education":
      return education.map((e) => `${e.degree}\n  ${e.institution} (${e.duration}) — GPA ${e.gpa}`).join("\n");
    case "certifications":
      return certifications
        .map((c) => `${c.title} — ${c.issuer}${c.platform ? ` (${c.platform})` : ""}, ${c.date}`)
        .join("\n");
    case "contact":
      return `Email:    ${personal.email}\nPhone:    ${personal.phoneDisplay}\nLinkedIn: ${personal.linkedin}\nGitHub:   ${personal.github}`;
    case "github":
      return `Opening ${personal.github} ...`;
    case "resume":
      return `Opening ${personal.resumeFileName} ...`;
    default:
      return null;
  }
}

type Line = { id: number; input?: string; output?: string; error?: boolean };

export function DeveloperTerminal() {
  const [lines, setLines] = useState<Line[]>([
    { id: 0, output: 'Type "help" to list commands. Use ↑ and ↓ for history.' },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const nextId = useRef(1);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el && lines.length > 1) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setHistory((h) => [...h, cmd]);
    setCursor(-1);
    setValue("");
    if (cmd.toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    const output = runCommand(cmd);
    if (cmd.toLowerCase() === "github") window.open(personal.github, "_blank", "noopener,noreferrer");
    if (cmd.toLowerCase() === "resume") window.open(personal.resume, "_blank", "noopener,noreferrer");
    const id = nextId.current++;
    setLines((l) => [
      ...l,
      output === null
        ? { id, input: cmd, output: `Command not found: ${cmd}. Type "help" to see what I understand.`, error: true }
        : { id, input: cmd, output },
    ]);
  };

  return (
    <Section eyebrow="Terminal" title="Meet the Developer" subtitle="An optional, interactive way to get to know me.">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-3">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-destructive/70" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-chart-4/80" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-success/80" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">developer.js</span>
          </div>
          <div className="max-h-[30rem] overflow-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]">
            <DeveloperObject />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-3">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-destructive/70" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-chart-4/80" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-success/80" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">jigar@portfolio: ~</span>
          </div>
          <div
            ref={scroller}
            onClick={() => input.current?.focus()}
            className="h-[26rem] flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]"
          >
            <div role="log" aria-live="polite" aria-label="Terminal output">
              {lines.map((l) => (
                <div key={l.id} className="mb-3">
                  {l.input ? (
                    <p>
                      <span className="text-success">➜</span> <span className="text-cyan">~</span>{" "}
                      <span className="text-foreground">{l.input}</span>
                    </p>
                  ) : null}
                  {l.output ? (
                    <pre className={`whitespace-pre-wrap break-words ${l.error ? "text-destructive" : "text-muted-foreground"}`}>
                      {l.output}
                    </pre>
                  ) : null}
                </div>
              ))}
            </div>
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                submit(value);
              }}
            >
              <label htmlFor="terminal-input" className="shrink-0">
                <span className="text-success">➜</span> <span className="text-cyan">~</span>
                <span className="sr-only"> Terminal command</span>
              </label>
              <input
                id="terminal-input"
                ref={input}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp" && history.length > 0) {
                    e.preventDefault();
                    const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
                    setCursor(next);
                    setValue(history[next] ?? "");
                  } else if (e.key === "ArrowDown" && cursor !== -1) {
                    e.preventDefault();
                    const next = cursor + 1;
                    if (next >= history.length) {
                      setCursor(-1);
                      setValue("");
                    } else {
                      setCursor(next);
                      setValue(history[next] ?? "");
                    }
                  }
                }}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="type a command"
                className="min-w-0 flex-1 bg-transparent text-foreground caret-primary outline-hidden placeholder:text-muted-foreground/50"
              />
            </form>
          </div>
          <ul className="flex flex-wrap gap-1.5 border-t border-border bg-surface p-3" aria-label="Quick commands">
            {terminalCommands.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => submit(c)}
                  className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] text-muted-foreground hover:border-primary hover:text-foreground"
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

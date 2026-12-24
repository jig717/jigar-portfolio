import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { personal } from "@/data/portfolio";

import { Monogram, ResumeButton } from "./shared";
import { TechIcon } from "./TechIcon";

function RotatingTitle() {
  const titles = personal.rotatingTitles;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Start only for visitors who have not asked for reduced motion.
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % titles.length), 2600);
    return () => window.clearInterval(id);
  }, [playing, titles.length]);

  return (
    <div className="mt-4 flex items-center gap-3">
      <p className="h-8 overflow-hidden font-mono text-base text-cyan sm:text-xl" aria-live="off">
        <span className="text-muted-foreground">&gt; </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={titles[index]}
            className="inline-block"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {titles[index]}
          </motion.span>
        </AnimatePresence>
        <span className="animate-blink">_</span>
      </p>
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        aria-label={playing ? "Pause rotating titles" : "Play rotating titles"}
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
      >
        {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
      </button>
    </div>
  );
}

const orbit = ["React.js", "Node.js", "MongoDB", "JavaScript", "TypeScript", "Next.js"];

const codeLines: { text: string; cls: string }[][] = [
  [{ text: "const ", cls: "text-primary" }, { text: "developer", cls: "text-foreground" }, { text: " = {", cls: "text-muted-foreground" }],
  [{ text: "  name: ", cls: "text-muted-foreground" }, { text: '"Jigar Mandal"', cls: "text-cyan" }, { text: ",", cls: "text-muted-foreground" }],
  [{ text: "  role: ", cls: "text-muted-foreground" }, { text: '"Full Stack MERN Developer"', cls: "text-cyan" }, { text: ",", cls: "text-muted-foreground" }],
  [{ text: "  stack: ", cls: "text-muted-foreground" }, { text: '["React", "Node", "MongoDB"]', cls: "text-cyan" }, { text: ",", cls: "text-muted-foreground" }],
  [{ text: "  openToWork: ", cls: "text-muted-foreground" }, { text: "true", cls: "text-primary" }, { text: ",", cls: "text-muted-foreground" }],
  [{ text: "};", cls: "text-muted-foreground" }],
];

function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-full max-w-[30rem]"
      style={{ perspective: "1000px" }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        setTilt({
          x: ((e.clientY - r.top) / r.height - 0.5) * -10,
          y: ((e.clientX - r.left) / r.width - 0.5) * 10,
        });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-gradient-brand opacity-25 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-dashed border-border" />
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full border border-border/60" />

      <div className="absolute inset-0 animate-orbit" aria-hidden="true">
        {orbit.map((name, i) => {
          const angle = (i / orbit.length) * 2 * Math.PI;
          const left = 50 + 50 * Math.cos(angle);
          const top = 50 + 50 * Math.sin(angle);
          return (
            <div
              key={name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left.toFixed(3)}%`, top: `${top.toFixed(3)}%` }}
            >
              <div className="animate-orbit-rev flex size-11 items-center justify-center rounded-xl border border-border bg-card shadow-lg sm:size-14">
                <TechIcon name={name} className="size-5 text-foreground sm:size-6" />
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="absolute inset-[17%] flex flex-col justify-center transition-transform duration-200 ease-out"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d" }}
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-glow">
          <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-destructive/70" />
            <span className="size-2.5 rounded-full bg-chart-4/80" />
            <span className="size-2.5 rounded-full bg-success/80" />
            <span className="ml-2 font-mono text-[10px] text-muted-foreground">developer.ts</span>
          </div>
          <pre className="overflow-hidden p-3 font-mono text-[9px] leading-relaxed sm:p-4 sm:text-[11px]" aria-hidden="true">
            {codeLines.map((line, i) => (
              <div key={i} className="whitespace-pre">
                {line.map((tok, j) => (
                  <span key={j} className={tok.cls}>
                    {tok.text}
                  </span>
                ))}
              </div>
            ))}
          </pre>
        </div>
        <div
          className="absolute -bottom-2 -right-2 animate-float sm:-bottom-4 sm:-right-4"
          style={{ transform: "translateZ(40px)" }}
        >
          {personal.photo ? (
            <img
              src={personal.photo}
              alt={`Portrait of ${personal.name}`}
              className="size-20 rounded-2xl border border-border object-cover shadow-glow sm:size-24"
            />
          ) : (
            <Monogram className="size-16 rounded-2xl text-2xl shadow-glow sm:size-20 sm:text-3xl" />
          )}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[min(100svh,62rem)] items-center overflow-hidden pb-20 pt-28">
      <div aria-hidden="true" className="absolute inset-0 bg-grid mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div aria-hidden="true" className="absolute -left-40 top-10 size-[28rem] rounded-full bg-primary/20 blur-[120px]" />
      <div aria-hidden="true" className="absolute -right-40 bottom-0 size-[26rem] rounded-full bg-cyan/15 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-success animate-pulse-dot" aria-hidden="true" />
            Available for opportunities
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-gradient">Jigar Mandal.</span>
          </h1>
          <RotatingTitle />
          <p className="mt-6 max-w-xl text-lg font-medium text-foreground sm:text-xl">{personal.tagline}</p>
          {personal.intro.map((p) => (
            <p key={p} className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {p}
            </p>
          ))}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-glow">
              <a href="#projects">
                Explore My Work <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <ResumeButton size="lg" variant="outline" />
            <Button asChild size="lg" variant="ghost">
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          <ul className="mt-8 flex items-center gap-3">
            {[
              { href: personal.github, label: "GitHub profile", icon: <SiGithub aria-hidden="true" className="size-4" />, ext: true },
              { href: personal.linkedin, label: "LinkedIn profile", icon: <FaLinkedinIn aria-hidden="true" className="size-4" />, ext: true },
              { href: `mailto:${personal.email}`, label: "Send an email", icon: <Mail aria-hidden="true" className="size-4" />, ext: false },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-foreground"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="px-6 sm:px-10 lg:px-4"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:flex"
      >
        Scroll
        <ArrowDown className="size-4 animate-float" aria-hidden="true" />
      </a>
    </section>
  );
}

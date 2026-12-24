import { motion } from "framer-motion";
import { Download } from "lucide-react";
import type { ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { personal } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-heading` : undefined} className={cn("py-12 sm:py-16", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-8 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>
          <h2 id={id ? `${id}-heading` : undefined} className="text-3xl font-bold sm:text-5xl">
            {title}
          </h2>
          {subtitle ? <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-xl bg-gradient-brand font-display text-sm font-bold text-primary-foreground",
        className,
      )}
    >
      {personal.initials}
    </span>
  );
}

export function ResumeButton({
  className,
  variant = "default",
  size = "default",
  label = "Download Resume",
}: Pick<ButtonProps, "className" | "variant" | "size"> & { label?: string }) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={personal.resume} download={personal.resumeFileName}>
        <Download aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

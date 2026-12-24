import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { stats } from "@/data/portfolio";

import { Reveal } from "./shared";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  // Server-rendered with the real value so it is correct without scripts.
  const [shown, setShown] = useState<number>(value);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-gradient sm:text-5xl">
      {shown}
      {suffix}
    </span>
  );
}

export function Statistics() {
  return (
    <section aria-label="Professional statistics" className="border-y border-border bg-surface">
      <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="flex flex-col-reverse gap-2 py-10 pr-4">
            <dt className="text-sm text-muted-foreground">{s.label}</dt>
            <dd>
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

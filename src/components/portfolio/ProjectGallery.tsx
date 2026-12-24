import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { Shot } from "@/data/projects";
import { cn } from "@/lib/utils";

function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<number | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      start.current = e.touches[0]?.clientX ?? null;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const end = e.changedTouches[0]?.clientX;
      if (start.current == null || end == null) return;
      const dx = end - start.current;
      if (dx > 50) onPrev();
      if (dx < -50) onNext();
      start.current = null;
    },
  };
}

function Arrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous screenshot" : "Next screenshot"}
      className={cn(
        "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-lg hover:bg-accent",
        dir === "prev" ? "left-2" : "right-2",
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}

export function ProjectGallery({ shots, title }: { shots: Shot[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const count = shots.length;
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const swipe = useSwipe(prev, next);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  useEffect(() => setZoomed(false), [index, fullscreen]);

  const shot = shots[index];
  if (!shot) return null;

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-border bg-background" {...swipe}>
        <button
          type="button"
          onClick={() => setFullscreen(true)}
          aria-label={`Open ${shot.caption} in fullscreen`}
          className="group relative flex aspect-video w-full items-center justify-center"
        >
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            decoding="async"
            className={cn("animate-in fade-in duration-300", shot.mobile ? "h-full w-auto" : "size-full object-contain")}
          />
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-2.5 py-1 text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 aria-hidden="true" className="size-3" /> Fullscreen
          </span>
        </button>
        {count > 1 ? (
          <>
            <Arrow dir="prev" onClick={prev} />
            <Arrow dir="next" onClick={next} />
          </>
        ) : null}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 text-sm">
        <p className="text-muted-foreground">{shot.caption}</p>
        <p className="shrink-0 font-mono text-xs text-muted-foreground" aria-live="polite">
          {index + 1} / {count}
        </p>
      </div>

      <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label={`${title} screenshots`}>
        {shots.map((s, i) => (
          <li key={s.src} className="shrink-0">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${s.caption}`}
              aria-current={i === index ? "true" : undefined}
              className={cn(
                "block h-14 w-24 overflow-hidden rounded-lg border-2 bg-background transition-opacity",
                i === index ? "border-primary" : "border-border opacity-60 hover:opacity-100",
              )}
            >
              <img src={s.src} alt="" loading="lazy" decoding="async" className={cn("size-full", s.mobile ? "object-contain" : "object-cover object-top")} />
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={fullscreen} onOpenChange={setFullscreen}>
        <DialogPortal>
          <DialogOverlay className="z-[60] bg-background/95" />
          <DialogPrimitive.Content
            className="fixed inset-0 z-[60] flex flex-col p-3 outline-hidden sm:p-6"
            {...swipe}
          >
            <DialogTitle className="sr-only">{title} screenshot</DialogTitle>
            <DialogDescription className="sr-only">{shot.alt}</DialogDescription>
            <div className="flex items-center justify-between gap-3 pb-3">
              <p className="min-w-0 truncate text-sm text-muted-foreground">
                {shot.caption} · {index + 1} / {count}
              </p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  aria-pressed={zoomed}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card hover:bg-accent"
                >
                  {zoomed ? <ZoomOut aria-hidden="true" className="size-4" /> : <ZoomIn aria-hidden="true" className="size-4" />}
                </button>
                <DialogClose
                  aria-label="Close fullscreen"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card hover:bg-accent"
                >
                  <X aria-hidden="true" className="size-4" />
                </DialogClose>
              </div>
            </div>
            <div className="relative min-h-0 flex-1 overflow-auto rounded-xl">
              <div className={cn("flex min-h-full items-center justify-center", zoomed ? "w-[200%]" : "h-full w-full")}>
                <img
                  src={shot.src}
                  alt={shot.alt}
                  onClick={() => setZoomed((z) => !z)}
                  className={cn(
                    zoomed ? "w-full cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in object-contain",
                  )}
                />
              </div>
            </div>
            {count > 1 ? (
              <>
                <Arrow dir="prev" onClick={prev} />
                <Arrow dir="next" onClick={next} />
              </>
            ) : null}
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    </div>
  );
}

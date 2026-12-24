import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function BrowserFrame({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-card shadow-xl", className)}>
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2">
        <span aria-hidden="true" className="size-2 rounded-full bg-destructive/70" />
        <span aria-hidden="true" className="size-2 rounded-full bg-chart-4/80" />
        <span aria-hidden="true" className="size-2 rounded-full bg-success/80" />
        <span className="ml-2 truncate rounded-md bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[1.1rem] border-4 border-foreground/80 bg-card shadow-2xl", className)}>
      {children}
    </div>
  );
}

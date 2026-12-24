import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TagProps {
  children: ReactNode;
  tone?: "neutral" | "accent" | "warning";
  className?: string;
}

/** Monospace label — used only for tags, metrics and technical labels. */
export function Tag({ children, tone = "neutral", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-medium leading-5 tracking-wide",
        tone === "neutral" && "border-line bg-bg text-muted",
        tone === "accent" && "border-accent/20 bg-accent-soft text-accent",
        tone === "warning" && "border-amber-300/70 bg-amber-50 text-amber-800",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div>
      <span aria-hidden="true" className="mb-4 block h-[3px] w-8 bg-spark" />
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
        {children}
      </p>
    </div>
  );
}

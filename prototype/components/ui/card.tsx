import * as React from "react";
import { cn } from "@/lib/cn";

type Accent = "none" | "primary" | "violet" | "pink" | "yellow";

const accentStyles: Record<Accent, string> = {
  none: "",
  primary: "border-l-4 border-l-primary",
  violet: "border-l-4 border-l-brand-violet-600",
  pink: "border-l-4 border-l-brand-pink-600",
  yellow: "border-l-4 border-l-brand-yellow-600",
};

export function Card({
  accent = "none",
  className,
  children,
  ...props
}: {
  accent?: Accent;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground rounded-2xl border border-border p-5 shadow-sm",
        accentStyles[accent],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-3 flex items-start justify-between gap-3", className)}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3 className={cn("text-lg font-semibold leading-tight tracking-tight", className)}>
      {children}
    </h3>
  );
}

export function CardEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-xs font-bold uppercase tracking-wide text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

import * as React from "react";
import { cn } from "@/lib/cn";

export function StatCard({
  eyebrow,
  value,
  label,
  tone = "default",
  className,
}: {
  eyebrow: string;
  value: React.ReactNode;
  label?: string;
  tone?: "default" | "accent";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 rounded-2xl border border-border p-5 shadow-sm",
        tone === "accent" ? "bg-brand-green-50" : "bg-card",
        className,
      )}
    >
      <span className="text-[0.7rem] font-bold uppercase tracking-wide text-brand-violet-700">
        {eyebrow}
      </span>
      <span className="text-3xl font-extrabold tracking-tight leading-none text-foreground">
        {value}
      </span>
      {label && (
        <span className="text-sm text-muted-foreground leading-snug">
          {label}
        </span>
      )}
    </div>
  );
}

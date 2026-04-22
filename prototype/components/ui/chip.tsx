import * as React from "react";
import { cn } from "@/lib/cn";

type Tone = "violet" | "green" | "pink" | "yellow" | "muted";

const toneStyles: Record<Tone, string> = {
  violet: "bg-brand-violet-100 text-brand-violet-800",
  green:  "bg-brand-green-100 text-brand-green-800",
  pink:   "bg-brand-pink-100 text-brand-pink-800",
  yellow: "bg-brand-yellow-100 text-brand-yellow-900",
  muted:  "bg-muted text-muted-foreground",
};

export function Chip({
  tone = "violet",
  className,
  children,
  ...props
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold leading-none tracking-wide",
        toneStyles[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

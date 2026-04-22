import * as React from "react";
import { cn } from "@/lib/cn";

type Tone = "green" | "violet" | "pink" | "yellow";

const toneStyles: Record<Tone, string> = {
  green:  "border-l-primary bg-brand-green-50",
  violet: "border-l-brand-violet-600 bg-brand-violet-50",
  pink:   "border-l-brand-pink-600 bg-brand-pink-50",
  yellow: "border-l-brand-yellow-600 bg-brand-yellow-50",
};

export function Quote({
  tone = "green",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border-l-4 px-5 py-4 text-[0.95rem] leading-relaxed italic text-neutral-800",
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}

import * as React from "react";
import { cn } from "@/lib/cn";

export function PageHeader({
  eyebrow,
  title,
  description,
  right,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-2 flex items-center gap-2">
            <span className="h-0.5 w-6 rounded-full bg-brand-violet-700" />
            <span className="text-xs font-bold uppercase tracking-wide text-brand-violet-700">
              {eyebrow}
            </span>
          </div>
        )}
        <h1 className="text-3xl lg:text-[2.25rem] font-extrabold leading-tight tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-3xl text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {right && <div className="flex items-center gap-2 shrink-0">{right}</div>}
    </header>
  );
}

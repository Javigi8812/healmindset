"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Check, User, BarChart3, ShieldCheck, Briefcase, Settings, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type Role = {
  id: string;
  label: string;
  name: string;
  caption: string;
  landingHref: string;
  icon: LucideIcon;
};

export const ROLES: Role[] = [
  {
    id: "empleado",
    label: "Empleado",
    name: "Laura Martín",
    caption: "Customer Success · Madrid",
    landingHref: "/empleado/invitacion",
    icon: User,
  },
  {
    id: "rrhh",
    label: "RRHH Admin",
    name: "Ana García",
    caption: "Acme Corp · HR Director",
    landingHref: "/rrhh/dashboard",
    icon: BarChart3,
  },
  {
    id: "prl",
    label: "PRL",
    name: "Carlos Ruiz",
    caption: "Prevención ajena · Técnico",
    landingHref: "/prl/mapa",
    icon: ShieldCheck,
  },
  {
    id: "gestoria",
    label: "Gestoría",
    name: "Formalia Gestoría",
    caption: "FUNDAE · 12 clientes",
    landingHref: "/gestoria",
    icon: Briefcase,
  },
  {
    id: "admin",
    label: "Admin NewCo",
    name: "Equipo NewCo",
    caption: "SuperAdmin",
    landingHref: "/admin/propuesta",
    icon: Settings,
  },
];

function roleFromPath(pathname: string): Role {
  if (pathname.startsWith("/empleado")) return ROLES[0];
  if (pathname.startsWith("/rrhh")) return ROLES[1];
  if (pathname.startsWith("/prl")) return ROLES[2];
  if (pathname.startsWith("/gestoria")) return ROLES[3];
  if (pathname.startsWith("/admin")) return ROLES[4];
  return ROLES[0];
}

export function RoleSwitcher() {
  const pathname = usePathname();
  const current = roleFromPath(pathname);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-roleswitcher]")) setOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [open]);

  const CurrentIcon = current.icon;

  return (
    <div data-roleswitcher className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-2.5 rounded-full border border-border bg-card",
          "px-3 py-1.5 text-sm shadow-sm hover:bg-muted transition-colors"
        )}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-violet-100 text-brand-violet-800">
          <CurrentIcon size={14} />
        </span>
        <div className="flex flex-col items-start leading-tight">
          <span className="text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
            DEMO · Rol
          </span>
          <span className="text-sm font-semibold text-foreground">{current.label}</span>
        </div>
        <ChevronDown size={14} className="text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-border bg-card shadow-lg">
          <div className="px-3 py-2 border-b border-border">
            <span className="text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
              Cambiar superficie · prototipo
            </span>
          </div>
          <div className="p-1">
            {ROLES.map((r) => {
              const RoleIcon = r.icon;
              const active = r.id === current.id;
              return (
                <Link
                  key={r.id}
                  href={r.landingHref}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors",
                    active ? "bg-brand-green-50" : "hover:bg-muted"
                  )}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-violet-100 text-brand-violet-800">
                    <RoleIcon size={15} />
                  </span>
                  <div className="flex flex-col leading-tight flex-1">
                    <span className="font-semibold text-foreground">{r.label}</span>
                    <span className="text-xs text-muted-foreground">{r.caption}</span>
                  </div>
                  {active && <Check size={14} className="text-brand-green-700" />}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

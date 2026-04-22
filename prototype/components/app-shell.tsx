"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { RoleSwitcher } from "./role-switcher";

type NavItem = {
  href: string;
  label: string;
  caption?: string;
};

type NavSection = {
  title: string;
  tone: "green" | "violet" | "pink" | "yellow" | "muted";
  items: NavItem[];
};

const SECTIONS: NavSection[] = [
  {
    title: "Empleado",
    tone: "pink",
    items: [
      { href: "/empleado/invitacion", label: "Invitación + consentimientos", caption: "§6.3" },
      { href: "/empleado/evaluacion", label: "Evaluación psicosocial", caption: "§6.4" },
      { href: "/empleado/resultado", label: "Resultado individual", caption: "§6.4" },
      { href: "/empleado/plan", label: "Plan formativo", caption: "§6.5" },
      { href: "/empleado/pildora/gestion-estres", label: "Píldora + firma eIDAS", caption: "§6.6–6.8" },
    ],
  },
  {
    title: "RRHH Admin",
    tone: "green",
    items: [
      { href: "/rrhh/dashboard", label: "Dashboard KPIs", caption: "§6.9" },
      { href: "/rrhh/plantilla", label: "Plantilla (CSV)", caption: "§6.2" },
      { href: "/rrhh/campanas", label: "Campañas", caption: "§6.1" },
    ],
  },
  {
    title: "PRL",
    tone: "violet",
    items: [
      { href: "/prl/mapa", label: "Mapa de riesgo", caption: "§6.10" },
      { href: "/prl/informe", label: "Informe PRL auditable", caption: "§6.11" },
    ],
  },
  {
    title: "Gestoría FUNDAE",
    tone: "yellow",
    items: [
      { href: "/gestoria", label: "Multi-cliente · SEPE", caption: "§6.13" },
    ],
  },
  {
    title: "Admin NewCo",
    tone: "muted",
    items: [
      { href: "/admin/propuesta", label: "Propuesta comercial", caption: "§6.14" },
      { href: "/admin/expediente/acme-2026", label: "Expediente FUNDAE", caption: "§6.12" },
    ],
  },
];

const toneDot: Record<NavSection["tone"], string> = {
  green: "bg-brand-green-500",
  violet: "bg-brand-violet-600",
  pink: "bg-brand-pink-600",
  yellow: "bg-brand-yellow-600",
  muted: "bg-neutral-400",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-muted/40">
      {/* Topbar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-4 lg:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span
              className="h-7 w-7 rounded-lg shadow-sm"
              style={{ background: "var(--gradient-logo)" }}
            />
            <span className="text-sm font-bold tracking-tight">
              NewCo <span className="text-muted-foreground font-medium">· Prototipo MVP</span>
            </span>
          </Link>

          <button
            className="ml-auto rounded-lg px-2 py-1 text-sm lg:hidden hover:bg-muted"
            onClick={() => setMobileOpen((v) => !v)}
          >
            Menú
          </button>

          <div className="hidden lg:flex items-center gap-2 ml-auto">
            <Link
              href="/"
              className="text-xs font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground"
            >
              ← Hub
            </Link>
            <span className="h-4 w-px bg-border mx-2" />
            <RoleSwitcher />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Sidebar */}
        <aside
          className={cn(
            "w-72 shrink-0 border-r border-border bg-background",
            "lg:block",
            mobileOpen ? "block fixed inset-y-14 left-0 z-30 overflow-y-auto" : "hidden",
          )}
        >
          <nav className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto p-4 space-y-5 no-scrollbar">
            {SECTIONS.map((section) => (
              <div key={section.title}>
                <div className="mb-1.5 flex items-center gap-2 px-2">
                  <span className={cn("h-1.5 w-1.5 rounded-full", toneDot[section.tone])} />
                  <span className="text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
                    {section.title}
                  </span>
                </div>
                <ul className="space-y-0.5">
                  {section.items.map((item) => {
                    const active =
                      pathname === item.href ||
                      (item.href.includes("/[") === false && pathname.startsWith(item.href));
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                            active
                              ? "bg-brand-green-50 text-foreground font-semibold"
                              : "text-foreground/80 hover:bg-muted hover:text-foreground",
                          )}
                        >
                          <span className="truncate">{item.label}</span>
                          {item.caption && (
                            <span className="shrink-0 text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
                              {item.caption}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            <div className="border-t border-border pt-4 px-2 text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Demo sin backend.</strong> Datos mockeados.
              Cambia de rol en la topbar para ver otra superficie.
            </div>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0">
          <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8 lg:py-10">{children}</div>
        </main>
      </div>
    </div>
  );
}

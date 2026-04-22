import Link from "next/link";
import { ArrowRight, User, BarChart3, ShieldCheck, Briefcase, Settings, Sparkles, type LucideIcon } from "lucide-react";

type Pantalla = {
  modulo: string;
  seccion: string;
  href: string;
  titulo: string;
  descripcion: string;
};

type Superficie = {
  id: string;
  label: string;
  tagline: string;
  icon: LucideIcon;
  tone: "pink" | "green" | "violet" | "yellow" | "muted";
  pantallas: Pantalla[];
};

const SURFACES: Superficie[] = [
  {
    id: "empleado",
    label: "Empleado",
    tagline: "El usuario final del producto. Si no abre, el cliente no renueva.",
    icon: User,
    tone: "pink",
    pantallas: [
      { modulo: "Invitación + consentimientos",      seccion: "§6.3",    href: "/empleado/invitacion",               titulo: "Bienvenida + consentimientos",    descripcion: "Privacy-by-default explícita y consentimientos granulares por tipo de tratamiento." },
      { modulo: "Evaluación psicosocial",             seccion: "§6.4",    href: "/empleado/evaluacion",               titulo: "Cuestionario adaptativo",          descripcion: "Stepper Likert con 12 ítems CoPsoQ-istas21 reducido · respuestas cifradas." },
      { modulo: "Resultado individual",               seccion: "§6.4",    href: "/empleado/resultado",                titulo: "Mapa de factores psicosociales",   descripcion: "Radar SVG de 6 factores + interpretación clínica + derivación sanitaria." },
      { modulo: "Plan formativo personalizado",       seccion: "§6.5",    href: "/empleado/plan",                     titulo: "Plan de 6 semanas · 4–8 acciones", descripcion: "Árbol de decisión determinista genera timeline con píldoras FUNDAE." },
      { modulo: "Píldora + firma eIDAS",              seccion: "§6.6–6.8",href: "/empleado/pildora/gestion-estres",   titulo: "Player + test + firma eIDAS",      descripcion: "Player anti-seek, evaluación final 70% corte, firma Signaturit mock." },
    ],
  },
  {
    id: "rrhh",
    label: "RRHH Admin",
    tagline: "Activa la campaña, mide engagement, justifica el ticket al CFO.",
    icon: BarChart3,
    tone: "green",
    pantallas: [
      { modulo: "Dashboard KPIs",         seccion: "§6.9", href: "/rrhh/dashboard", titulo: "Activación · completion · FUNDAE", descripcion: "KPIs con k-anonimity ≥ 5 · gráfica evolución · desglose por departamento." },
      { modulo: "Plantilla (CSV)",        seccion: "§6.2", href: "/rrhh/plantilla", titulo: "Import CSV con validación + diff", descripcion: "Altas, bajas, cambios vs. plantilla anterior · errores detectables inline." },
      { modulo: "Campañas",               seccion: "§6.1", href: "/rrhh/campanas",  titulo: "Listado + wizard nueva campaña",   descripcion: "Configurar acciones, fechas y plantilla objetivo · lanzar invitaciones." },
    ],
  },
  {
    id: "prl",
    label: "PRL",
    tagline: "Genera el informe que la ITSS espera. Cumplimiento sin papel muerto.",
    icon: ShieldCheck,
    tone: "violet",
    pantallas: [
      { modulo: "Mapa de riesgo",          seccion: "§6.10", href: "/prl/mapa",    titulo: "Heatmap factor × departamento",    descripcion: "Intensidad 0–100 con k-anonimity · focos críticos destacados · plan intervención." },
      { modulo: "Informe PRL auditable",   seccion: "§6.11", href: "/prl/informe", titulo: "Preview informe PDF firmado",       descripcion: "Portada, metodología, factores, plan, seguimiento · hash SHA-256 + firmas eIDAS." },
    ],
  },
  {
    id: "gestoria",
    label: "Gestoría FUNDAE",
    tagline: "Subdominio separado · control plane aislado · sin datos clínicos.",
    icon: Briefcase,
    tone: "yellow",
    pantallas: [
      { modulo: "Multi-cliente · SEPE", seccion: "§6.13", href: "/gestoria", titulo: "5 clientes · ZIP + XML SEPE", descripcion: "Cartera de clientes, descargas masivas, canal de soporte con NewCo por expediente." },
    ],
  },
  {
    id: "admin",
    label: "Admin NewCo",
    tagline: "Equipo interno · MFA obligatorio · nunca ve datos clínicos en claro.",
    icon: Settings,
    tone: "muted",
    pantallas: [
      { modulo: "Propuesta comercial", seccion: "§6.14", href: "/admin/propuesta",              titulo: "Calculadora FUNDAE + IS",        descripcion: "Genera PDF con cálculo honesto de bonificación y coste neto replicable por gestoría." },
      { modulo: "Expediente FUNDAE",   seccion: "§6.12", href: "/admin/expediente/acme-2026",   titulo: "10 artefactos auto-generados",    descripcion: "Vista detallada de un expediente con todos los documentos §7 del spec + audit log." },
    ],
  },
];

const toneBg: Record<Superficie["tone"], string> = {
  pink:   "bg-brand-pink-100 text-brand-pink-800",
  green:  "bg-brand-green-100 text-brand-green-800",
  violet: "bg-brand-violet-100 text-brand-violet-800",
  yellow: "bg-brand-yellow-100 text-brand-yellow-900",
  muted:  "bg-muted text-muted-foreground",
};

const toneBorder: Record<Superficie["tone"], string> = {
  pink:   "border-l-brand-pink-600",
  green:  "border-l-brand-green-500",
  violet: "border-l-brand-violet-600",
  yellow: "border-l-brand-yellow-600",
  muted:  "border-l-neutral-400",
};

export default function Home() {
  const totalPantallas = SURFACES.reduce((acc, s) => acc + s.pantallas.length, 0);

  return (
    <main className="min-h-screen bg-gradient-hero-v">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:py-16">
        <header className="mb-10 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl shadow-md" style={{ background: "var(--gradient-logo)" }} />
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-brand-violet-800">
                NewCo · Prototipo MVP · {totalPantallas} pantallas
              </div>
              <div className="text-xs text-muted-foreground">
                Next.js 14 + design system Healmind · datos mockeados · sin backend
              </div>
            </div>
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight max-w-3xl">
            Vista de pájaro del MVP <span className="bg-gradient-text bg-clip-text text-transparent">NewCo</span>,<br className="hidden md:block" />
            las 14 secciones del spec convertidas en pantallas.
          </h1>

          <p className="text-lg leading-relaxed max-w-3xl text-neutral-800">
            Cada tarjeta abajo es una <strong>superficie del producto</strong> con sus pantallas
            representativas. Navega libremente · cambia de rol con el selector de la topbar ·
            la maquetación consume directamente los tokens del <Link href="/../design-system/preview.html" className="underline decoration-brand-violet-400">design system de Healmind</Link>.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Link
              href="/empleado/invitacion"
              className="inline-flex items-center gap-2 rounded-full bg-brand-green-200 text-brand-green-900 px-5 py-2.5 font-semibold hover:bg-brand-green-300 transition-colors"
            >
              <Sparkles size={15} />
              Empezar por el flujo del empleado
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/rrhh/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-brand-violet-100 text-brand-violet-800 px-5 py-2.5 font-semibold hover:bg-brand-violet-200 transition-colors"
            >
              Ver dashboard RRHH
            </Link>
            <Link
              href="/"
              className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              ← Volver al hub
            </Link>
          </div>
        </header>

        <div className="space-y-8">
          {SURFACES.map((s) => {
            const Icon = s.icon;
            return (
              <section key={s.id}>
                <header className="mb-3 flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneBg[s.tone]}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold leading-tight tracking-tight">
                      {s.label}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {s.tagline}
                    </p>
                  </div>
                </header>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {s.pantallas.map((p) => (
                    <Link
                      key={p.href}
                      href={p.href}
                      className={`group flex flex-col gap-1.5 rounded-2xl border border-border bg-card p-4 shadow-sm border-l-4 ${toneBorder[s.tone]} transition-all hover:-translate-y-0.5 hover:shadow-md`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
                          {p.seccion} · {p.modulo}
                        </span>
                        <ArrowRight size={14} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <div className="font-bold text-[0.95rem] leading-snug">{p.titulo}</div>
                      <div className="text-xs text-muted-foreground leading-relaxed">
                        {p.descripcion}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <footer className="mt-12 pt-6 border-t border-border/60 text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Prototipo sin backend.</strong> Datos mockeados en{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono">lib/mock/</code>.
          En v1 real cada pantalla consumirá la API NestJS contra PostgreSQL multi-tenant (RLS).
          Design system Healmind importado vía preset de Tailwind sin redefinir tokens.
          {" · javier@performanze.io · confidencial"}
        </footer>
      </div>
    </main>
  );
}

import Link from "next/link";
import { Check, Play, Clock, CircleDashed, ChevronRight, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { myPlan } from "@/lib/mock/content";
import { getAction } from "@/lib/mock/content";
import { cn } from "@/lib/cn";

export default function PlanPage() {
  const totalHoras = myPlan.reduce((acc, w) => {
    const a = getAction(w.actionSlug);
    return acc + (a?.horas ?? 0);
  }, 0);
  const completadas = myPlan.filter((w) => w.estado === "completada").length;
  const progreso = completadas / myPlan.length;
  const siguiente = myPlan.find((w) => w.estado !== "completada");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.5 · Plan formativo personalizado"
        title={
          <>
            Tu plan de <span className="bg-gradient-text bg-clip-text text-transparent">6 semanas</span>
          </>
        }
        description={
          <>
            Generado automáticamente según tu perfil de factores. Máximo 2 píldoras por semana
            para no saturar. Todas las acciones son <strong>100% bonificables FUNDAE</strong>.
          </>
        }
      />

      {/* Resumen */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardEyebrow>Acciones</CardEyebrow>
          <div className="mt-1 text-3xl font-extrabold leading-none">{myPlan.length}</div>
          <div className="text-xs text-muted-foreground mt-1">en 6 semanas</div>
        </Card>
        <Card>
          <CardEyebrow>Horas acreditables</CardEyebrow>
          <div className="mt-1 text-3xl font-extrabold leading-none">{totalHoras} h</div>
          <div className="text-xs text-muted-foreground mt-1">FUNDAE con firma eIDAS</div>
        </Card>
        <Card>
          <CardEyebrow>Progreso</CardEyebrow>
          <div className="mt-1 flex items-center gap-2">
            <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
              <div
                className="h-full bg-primary"
                style={{ width: `${progreso * 100}%` }}
              />
            </div>
            <span className="text-sm font-bold tabular-nums">{completadas}/{myPlan.length}</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">Completadas</div>
        </Card>
      </div>

      {/* CTA siguiente */}
      {siguiente && (
        <Card accent="primary" className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-100">
            <Sparkles className="text-brand-green-700" size={20} />
          </div>
          <div className="flex-1">
            <CardEyebrow>Siguiente esta semana</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5">
              {getAction(siguiente.actionSlug)?.denominacion}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {getAction(siguiente.actionSlug)?.resumen}
            </p>
          </div>
          <Button variant="primary" href={`/empleado/pildora/${siguiente.actionSlug}`}>
            {siguiente.estado === "en_progreso" ? "Continuar" : "Empezar"}
            <ChevronRight size={15} />
          </Button>
        </Card>
      )}

      {/* Timeline */}
      <section>
        <h2 className="text-lg font-bold mb-3">Plan completo</h2>
        <div className="space-y-2">
          {myPlan.map((week) => {
            const action = getAction(week.actionSlug);
            if (!action) return null;
            return (
              <Link
                key={week.semana}
                href={`/empleado/pildora/${week.actionSlug}`}
                className={cn(
                  "flex items-center gap-4 rounded-2xl border p-4 transition-colors",
                  week.estado === "completada"
                    ? "border-brand-green-200 bg-brand-green-50"
                    : week.estado === "en_progreso"
                    ? "border-brand-violet-200 bg-brand-violet-50"
                    : "border-border bg-card hover:bg-muted/40",
                )}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background border border-border">
                  {week.estado === "completada" ? (
                    <Check size={18} className="text-brand-green-700" />
                  ) : week.estado === "en_progreso" ? (
                    <Play size={16} className="text-brand-violet-700" />
                  ) : (
                    <CircleDashed size={18} className="text-muted-foreground" />
                  )}
                </div>
                <div className="w-14 shrink-0">
                  <div className="text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
                    Semana
                  </div>
                  <div className="text-xl font-extrabold leading-none">{week.semana}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold truncate">{action.denominacion}</span>
                    <Chip tone="muted">{action.codigo}</Chip>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {action.horas}h · {action.duracionMin} min
                    </span>
                    <span>·</span>
                    <span>{action.modalidad}</span>
                    {week.estado === "completada" && (
                      <>
                        <span>·</span>
                        <span className="text-brand-green-700 font-semibold">✓ Firmada eIDAS</span>
                      </>
                    )}
                  </div>
                </div>
                <ChevronRight size={16} className="text-muted-foreground shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      <div className="text-xs text-muted-foreground border-t border-border pt-4">
        Puedes pedir una <strong>re-evaluación intermedia</strong> cuando hayas completado 3 acciones.
        El plan se ajustará automáticamente según tus nuevos resultados.
      </div>
    </div>
  );
}

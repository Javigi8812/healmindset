"use client";

import * as React from "react";
import { Rocket, Calendar, Users, CheckCircle2, Play, Clock, Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { catalog } from "@/lib/mock/content";
import { cn } from "@/lib/cn";

const CAMPAIGNS = [
  { id: "2026-q2", nombre: "Q2 2026 · Gestión del estrés", estado: "En curso",    empleados: 187, desde: "01 abr", hasta: "15 may", completion: 0.52, tone: "green" as const  },
  { id: "2026-q1", nombre: "Q1 2026 · Onboarding bienestar", estado: "Cerrada",   empleados: 154, desde: "12 ene", hasta: "28 feb", completion: 0.74, tone: "muted" as const  },
  { id: "2025-h2", nombre: "H2 2025 · Liderazgo consciente", estado: "Cerrada",   empleados: 42,  desde: "01 oct", hasta: "15 nov", completion: 0.81, tone: "muted" as const  },
];

export default function CampanasPage() {
  const [wizardOpen, setWizardOpen] = React.useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.1 · Campañas"
        title="Campañas formativas"
        description="Una campaña agrupa un conjunto de acciones formativas + plantilla + duración. Cada campaña se registra como conjunto de expedientes FUNDAE auditable."
        right={
          <Button variant="primary" onClick={() => setWizardOpen(true)}>
            <Plus size={15} /> Nueva campaña
          </Button>
        }
      />

      {wizardOpen && <NewCampaignWizard onClose={() => setWizardOpen(false)} />}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CAMPAIGNS.map((c) => (
          <Card key={c.id} accent={c.estado === "En curso" ? "primary" : "none"}>
            <div className="flex items-center justify-between mb-2">
              <CardEyebrow>Campaña · {c.id}</CardEyebrow>
              <Chip tone={c.tone}>{c.estado}</Chip>
            </div>
            <h3 className="text-base font-bold leading-tight mb-3">{c.nombre}</h3>

            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users size={13} /> {c.empleados} empleados
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar size={13} /> {c.desde} → {c.hasta}
              </div>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-muted-foreground font-semibold">Completion</span>
                <span className="font-bold tabular-nums">{Math.round(c.completion * 100)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full",
                    c.estado === "En curso" ? "bg-primary" : "bg-neutral-400",
                  )}
                  style={{ width: `${c.completion * 100}%` }}
                />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                {c.estado === "En curso" ? <Play size={13} /> : <CheckCircle2 size={13} />}
                {c.estado === "En curso" ? "Gestionar" : "Ver resultados"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function NewCampaignWizard({ onClose }: { onClose: () => void }) {
  const [step, setStep] = React.useState(1);
  const [nombre, setNombre] = React.useState("");
  const [selected, setSelected] = React.useState<string[]>([]);
  const totalHoras = selected.reduce((acc, s) => {
    const a = catalog.find((c) => c.slug === s);
    return acc + (a?.horas ?? 0);
  }, 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center p-0 md:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card rounded-t-2xl md:rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-card border-b border-border px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide font-bold">
              Paso {step} de 3
            </div>
            <h2 className="text-lg font-bold mt-0.5">Nueva campaña</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>Cancelar</Button>
        </div>

        <div className="p-5 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-semibold mb-1.5 block">Nombre de la campaña</span>
                <input
                  type="text"
                  placeholder="Q3 2026 · Gestión del estrés laboral"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:border-ring focus:outline-none"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-sm font-semibold mb-1.5 block">Inicio</span>
                  <input type="date" className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold mb-1.5 block">Fin</span>
                  <input type="date" className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm" />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold mb-1.5 block">Duración del plan individual</span>
                <select className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm">
                  <option>6 semanas (recomendado)</option>
                  <option>3 semanas · intensivo</option>
                  <option>12 semanas · extendido</option>
                </select>
              </label>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="text-sm text-muted-foreground mb-3">
                Selecciona las acciones formativas del catálogo. El plan de cada empleado se generará
                automáticamente priorizando acciones que cubran sus factores de mayor riesgo.
              </p>
              <div className="space-y-2">
                {catalog.map((a) => {
                  const active = selected.includes(a.slug);
                  return (
                    <label
                      key={a.slug}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors",
                        active ? "border-brand-green-400 bg-brand-green-50" : "border-border hover:bg-muted/40",
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={(e) =>
                          setSelected((s) =>
                            e.target.checked ? [...s, a.slug] : s.filter((x) => x !== a.slug),
                          )
                        }
                        className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm truncate">{a.denominacion}</span>
                          <Chip tone="muted">{a.codigo}</Chip>
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {a.modalidad} · {a.horas}h · bonif. {a.bonificacion}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <Card accent="primary">
                <CardEyebrow>Resumen</CardEyebrow>
                <h3 className="text-lg font-bold mt-0.5">{nombre || "Campaña sin nombre"}</h3>
                <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                  <div>
                    <div className="text-xs text-muted-foreground">Acciones</div>
                    <div className="font-bold">{selected.length}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Horas FUNDAE</div>
                    <div className="font-bold">{totalHoras} h</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Plantilla objetivo</div>
                    <div className="font-bold">218 empleados</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Duración plan</div>
                    <div className="font-bold">6 semanas</div>
                  </div>
                </div>
              </Card>

              <div className="rounded-xl border border-brand-yellow-200 bg-brand-yellow-50 px-4 py-3 text-sm">
                <strong>Se lanzarán 218 invitaciones por email</strong> con tu firma corporativa + disclaimer NewCo.
                Los expedientes FUNDAE se empezarán a generar al matricularse cada empleado.
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
            >
              Atrás
            </Button>
            <div className="flex items-center gap-3">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Clock size={11} /> {totalHoras}h totales · {selected.length} acciones
              </div>
              {step < 3 ? (
                <Button variant="primary" onClick={() => setStep((s) => s + 1)}>
                  Siguiente
                </Button>
              ) : (
                <Button variant="primary" onClick={onClose}>
                  <Rocket size={14} /> Lanzar campaña
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

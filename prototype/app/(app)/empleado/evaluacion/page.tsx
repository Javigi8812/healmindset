"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, Info } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { questionnaire } from "@/lib/mock/questionnaire";
import { factorLabels } from "@/lib/mock/factors";
import { cn } from "@/lib/cn";

export default function EvaluacionPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, number | null>>(
    Object.fromEntries(questionnaire.map((q) => [q.id, null])),
  );

  const q = questionnaire[step];
  const progress = (step + 1) / questionnaire.length;
  const selected = answers[q.id];
  const done = step === questionnaire.length - 1;

  function next() {
    if (done) {
      router.push("/empleado/resultado");
      return;
    }
    setStep((s) => s + 1);
  }

  function prev() {
    setStep((s) => Math.max(0, s - 1));
  }

  function choose(value: number) {
    setAnswers((a) => ({ ...a, [q.id]: value }));
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.4 · Evaluación psicosocial"
        title="Cuestionario adaptativo"
        description="Tu respuesta queda cifrada con una clave derivada de tu contraseña. Ni el DBA ni NewCo pueden leerla. Tardarás unos 15 minutos."
        right={
          <Chip tone="green">
            <Lock size={12} /> Respuesta cifrada
          </Chip>
        }
      />

      {/* Progress bar */}
      <div>
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-semibold text-muted-foreground uppercase tracking-wide">
            Pregunta {step + 1} de {questionnaire.length}
          </span>
          <span className="font-semibold text-brand-violet-700 uppercase tracking-wide">
            Factor · {factorLabels[q.factor].label}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Pregunta + respuestas */}
      <Card className="p-7 lg:p-9">
        <p className="mb-6 text-xl font-semibold leading-snug tracking-tight">{q.text}</p>

        <div className="space-y-2">
          {q.options.map((opt) => {
            const active = selected === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => choose(opt.value)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors",
                  active
                    ? "border-brand-green-400 bg-brand-green-50"
                    : "border-border bg-background hover:bg-muted/50",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
                    active
                      ? "border-brand-green-600 bg-brand-green-500"
                      : "border-border bg-background",
                  )}
                >
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                  )}
                </span>
                <span className="flex-1 font-medium">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Controles */}
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={prev} disabled={step === 0}>
          <ArrowLeft size={15} /> Anterior
        </Button>

        <div className="hidden lg:flex items-center gap-1.5 text-xs text-muted-foreground">
          <Info size={13} />
          <span>
            Puedes pausar y retomar en las próximas 48h. Respuestas cifradas tras guardar.
          </span>
        </div>

        <Button variant="primary" onClick={next} disabled={selected === null}>
          {done ? "Ver mi resultado" : "Siguiente"} <ArrowRight size={15} />
        </Button>
      </div>
    </div>
  );
}

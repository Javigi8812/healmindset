"use client";

import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, FileText, Download, CheckCircle2, BookOpen, Target, Award } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { VideoPlayerShell } from "@/components/video-player-shell";
import { EidasSignatureModal } from "@/components/eidas-signature";
import { getAction } from "@/lib/mock/content";
import { cn } from "@/lib/cn";

const TEST_PREGUNTAS = [
  {
    q: "¿Cuál de las siguientes técnicas ayuda mejor a reducir la activación fisiológica?",
    opts: [
      "Respiración diafragmática lenta",
      "Hiperventilación breve",
      "Comer algo dulce",
      "Multitarea agresiva",
    ],
    correct: 0,
  },
  {
    q: "Según el modelo demanda–control de Karasek, el estrés crónico aparece cuando…",
    opts: [
      "La demanda es baja y el control es alto",
      "La demanda es alta y el control es bajo",
      "Hay pausas frecuentes",
      "El apoyo social es alto",
    ],
    correct: 1,
  },
  {
    q: "Una pausa activa efectiva dura aproximadamente:",
    opts: ["15 minutos", "60 segundos", "5 horas", "No hace falta descansar"],
    correct: 1,
  },
];

export default function PildoraPage({ params }: { params: { slug: string } }) {
  const action = getAction(params.slug);
  if (!action) notFound();

  const [stage, setStage] = React.useState<"contenido" | "test" | "firma" | "completada">(
    "contenido",
  );
  const [answers, setAnswers] = React.useState<(number | null)[]>([null, null, null]);
  const [signModalOpen, setSignModalOpen] = React.useState(false);

  const aciertos = answers.filter((a, i) => a === TEST_PREGUNTAS[i].correct).length;
  const nota = (aciertos / TEST_PREGUNTAS.length) * 100;
  const aprobado = nota >= 70;

  return (
    <div className="space-y-6">
      <Link
        href="/empleado/plan"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft size={14} /> Mi plan
      </Link>

      <PageHeader
        eyebrow={`§6.6–6.8 · Acción formativa · ${action.codigo}`}
        title={action.denominacion}
        description={action.resumen}
        right={
          <div className="flex gap-2 flex-wrap">
            <Chip tone="green">{action.modalidad}</Chip>
            <Chip tone="violet">{action.horas} h FUNDAE</Chip>
            <Chip tone="green">Bonif. {action.bonificacion}</Chip>
          </div>
        }
      />

      {/* Stepper top */}
      <div className="flex items-center gap-2 text-xs font-semibold">
        {(["contenido", "test", "firma", "completada"] as const).map((s, i, arr) => {
          const current = s === stage;
          const pastIndex = arr.indexOf(stage);
          const past = i < pastIndex || stage === "completada";
          const labels = { contenido: "Contenido", test: "Evaluación", firma: "Firma eIDAS", completada: "Certificado" };
          return (
            <React.Fragment key={s}>
              <div
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-1.5",
                  current && "bg-brand-violet-100 text-brand-violet-800",
                  past && !current && "bg-brand-green-100 text-brand-green-800",
                  !current && !past && "bg-muted text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-full text-[0.6rem] font-bold",
                    current && "bg-brand-violet-600 text-white",
                    past && !current && "bg-brand-green-600 text-white",
                    !current && !past && "bg-muted-foreground/30",
                  )}
                >
                  {past && !current ? "✓" : i + 1}
                </span>
                {labels[s]}
              </div>
              {i < arr.length - 1 && (
                <div className="h-px w-4 bg-border" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {stage === "contenido" && (
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4">
            <VideoPlayerShell
              title={action.denominacion}
              durationMin={action.duracionMin}
              codigo={action.codigo}
            />

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                <FileText size={14} /> Transcripción
              </Button>
              <Button variant="outline" size="sm">
                <Download size={14} /> Material didáctico (PDF)
              </Button>
              <Button variant="outline" size="sm">
                <BookOpen size={14} /> Guía del alumno
              </Button>
            </div>

            <div className="flex justify-end">
              <Button variant="primary" onClick={() => setStage("test")}>
                He terminado el contenido → Evaluación final
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <Card>
              <CardEyebrow>Objetivos de aprendizaje</CardEyebrow>
              <ul className="mt-2 space-y-1.5 text-sm">
                {action.objetivos.map((obj, i) => (
                  <li key={i} className="flex gap-2">
                    <Target size={14} className="text-brand-violet-700 mt-0.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card accent="primary">
              <CardEyebrow>Expediente FUNDAE</CardEyebrow>
              <p className="text-sm mt-1 text-foreground/85">
                Al completar esta acción se generará automáticamente tu expediente con:
                listado de alumnos, control de asistencia, nota del test, firma eIDAS de
                matrícula y finalización, y XML SEPE.
              </p>
            </Card>
          </div>
        </div>
      )}

      {stage === "test" && (
        <Card>
          <CardEyebrow>Evaluación final · nota de corte 70 %</CardEyebrow>
          <h2 className="text-xl font-bold mt-1 mb-4">
            3 preguntas · banco aleatorizado · máximo 3 intentos
          </h2>
          <div className="space-y-5">
            {TEST_PREGUNTAS.map((p, i) => (
              <div key={i}>
                <p className="font-semibold mb-2">
                  {i + 1}. {p.q}
                </p>
                <div className="space-y-1.5">
                  {p.opts.map((opt, j) => {
                    const selected = answers[i] === j;
                    return (
                      <label
                        key={j}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors",
                          selected
                            ? "border-brand-green-400 bg-brand-green-50"
                            : "border-border bg-background hover:bg-muted/50",
                        )}
                      >
                        <input
                          type="radio"
                          name={`q${i}`}
                          checked={selected}
                          onChange={() =>
                            setAnswers((a) => {
                              const next = [...a];
                              next[i] = j;
                              return next;
                            })
                          }
                          className="h-4 w-4 accent-[hsl(var(--primary))]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 mt-6 pt-5 border-t border-border">
            <Button variant="ghost" onClick={() => setStage("contenido")}>
              <ChevronLeft size={14} /> Volver al contenido
            </Button>
            <div className="flex items-center gap-3">
              {answers.every((a) => a !== null) && (
                <div className="text-sm">
                  Nota · <strong className={aprobado ? "text-brand-green-700" : "text-brand-pink-700"}>{nota.toFixed(0)}%</strong>
                </div>
              )}
              <Button
                variant="primary"
                disabled={!answers.every((a) => a !== null)}
                onClick={() => aprobado && setStage("firma")}
              >
                {aprobado ? "Continuar a firma" : "Entregar"}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {stage === "firma" && (
        <Card accent="violet">
          <CardEyebrow>Firma digital eIDAS · §6.8</CardEyebrow>
          <h2 className="text-xl font-bold mt-1 mb-2">
            Último paso: firma tu finalización
          </h2>
          <p className="text-sm text-foreground/85 max-w-2xl">
            Has aprobado la evaluación final ({nota.toFixed(0)}%). Para cerrar la acción
            y que cuente como FUNDAE, firma digitalmente la finalización con eIDAS.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={() => setSignModalOpen(true)}>
              <Award size={15} /> Firmar finalización
            </Button>
            <span className="text-xs text-muted-foreground">
              Proveedor: Signaturit · Valor probatorio UE.
            </span>
          </div>
        </Card>
      )}

      {stage === "completada" && (
        <Card accent="primary" className="text-center py-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-green-100 mb-4">
            <CheckCircle2 className="text-brand-green-700" size={32} />
          </div>
          <h2 className="text-2xl font-extrabold mb-2">¡Acción completada!</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-5">
            Tu certificado digital con código de verificación se ha añadido a tu expediente
            FUNDAE. {action.horas} h acreditadas.
          </p>
          <div className="flex gap-2 justify-center flex-wrap">
            <Button variant="outline">
              <Download size={14} /> Descargar certificado
            </Button>
            <Button variant="primary" href="/empleado/plan">
              Volver al plan
            </Button>
          </div>
        </Card>
      )}

      <EidasSignatureModal
        open={signModalOpen}
        onClose={() => setSignModalOpen(false)}
        onSigned={() => setStage("completada")}
        context={{
          accion: action.denominacion,
          codigo: action.codigo,
          tipo: "finalizacion",
        }}
      />
    </div>
  );
}

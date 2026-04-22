"use client";

import * as React from "react";
import { Upload, FileSpreadsheet, Check, Plus, Minus, RefreshCcw, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Quote } from "@/components/ui/quote";

/** Diff simulado entre plantilla anterior y la nueva importación. */
const DIFF = {
  altas: [
    { nif: "12345678A", nombre: "Clara Iglesias", dpt: "Operaciones", centro: "Barcelona" },
    { nif: "23456789B", nombre: "Ricardo Castro", dpt: "Marketing", centro: "Madrid" },
    { nif: "34567890C", nombre: "Sofía Gómez", dpt: "Customer Success", centro: "Madrid" },
  ],
  bajas: [
    { nif: "45678901D", nombre: "Antonio Pérez", dpt: "Ventas", centro: "Madrid", motivo: "Fin de contrato" },
  ],
  cambios: [
    { nif: "56789012E", nombre: "Laura Martín", cambio: "Dpto: Customer Success → CS Lead" },
    { nif: "67890123F", nombre: "Héctor Blanco", cambio: "Centro: Madrid → Remoto" },
  ],
};

const VALIDACIONES = [
  { label: "Filas detectadas", value: "218", ok: true },
  { label: "Campos obligatorios", value: "8/8", ok: true },
  { label: "NIF válidos", value: "216/218", ok: false, detalle: "2 errores — descargar informe" },
  { label: "Emails únicos", value: "218/218", ok: true },
  { label: "Duplicados", value: "0", ok: true },
];

export default function PlantillaPage() {
  const [uploaded, setUploaded] = React.useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.2 · Plantilla"
        title="Importar plantilla de empleados"
        description={
          <>
            CSV con campos obligatorios: NIF, email, nombre, fecha de nacimiento, departamento,
            centro, categoría profesional, horas de cotización anuales.
            La plantilla <strong>sólo se usa para matricular alumnos</strong>; los datos clínicos
            nunca se cruzan por NIF sin consentimiento.
          </>
        }
        right={
          <Button variant="outline" size="sm">
            <FileSpreadsheet size={14} /> Descargar plantilla CSV
          </Button>
        }
      />

      {!uploaded && (
        <Card className="border-dashed border-2 p-10">
          <div className="text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-violet-100">
              <Upload className="text-brand-violet-700" size={26} />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1">Sube tu plantilla actualizada</h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Formato CSV · UTF-8 · separador coma o punto y coma.
                Validaremos automáticamente antes de aplicar cambios.
              </p>
            </div>
            <div className="flex justify-center gap-2 flex-wrap">
              <Button variant="primary" onClick={() => setUploaded(true)}>
                Seleccionar archivo CSV
              </Button>
              <Button variant="ghost" onClick={() => setUploaded(true)}>
                Simular importación (demo)
              </Button>
            </div>
          </div>
        </Card>
      )}

      {uploaded && (
        <>
          <div className="flex items-center gap-3 rounded-xl border border-brand-green-200 bg-brand-green-50 px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green-100">
              <FileSpreadsheet className="text-brand-green-700" size={16} />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-sm">plantilla_acme_2026_q2.csv</div>
              <div className="text-xs text-muted-foreground">218 filas · 24 KB · importada hace 2 min</div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setUploaded(false)}>
              <RefreshCcw size={14} /> Cambiar archivo
            </Button>
          </div>

          {/* Validación */}
          <Card>
            <CardEyebrow>Validación automática</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5 mb-3">Comprobaciones previas</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {VALIDACIONES.map((v) => (
                <div
                  key={v.label}
                  className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5"
                >
                  {v.ok ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-green-100 text-brand-green-700">
                      <Check size={13} />
                    </span>
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-yellow-100 text-brand-yellow-800">
                      <AlertTriangle size={13} />
                    </span>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold">{v.label}</div>
                    {v.detalle && (
                      <div className="text-xs text-muted-foreground truncate">{v.detalle}</div>
                    )}
                  </div>
                  <span className="text-sm font-bold tabular-nums">{v.value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Diff vs anterior */}
          <Card>
            <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
              <div>
                <CardEyebrow>Diferencias vs. plantilla anterior</CardEyebrow>
                <h3 className="text-lg font-bold mt-0.5">Cambios a aplicar</h3>
              </div>
              <div className="flex gap-2 text-xs">
                <Chip tone="green">
                  <Plus size={11} /> {DIFF.altas.length} altas
                </Chip>
                <Chip tone="pink">
                  <Minus size={11} /> {DIFF.bajas.length} bajas
                </Chip>
                <Chip tone="violet">
                  <RefreshCcw size={11} /> {DIFF.cambios.length} cambios
                </Chip>
              </div>
            </div>

            <div className="space-y-4">
              <section>
                <h4 className="text-[0.7rem] font-bold uppercase tracking-wide text-brand-green-700 mb-1.5">
                  Altas nuevas
                </h4>
                <div className="divide-y divide-border rounded-lg border border-border bg-background">
                  {DIFF.altas.map((e) => (
                    <div key={e.nif} className="flex items-center gap-3 px-3 py-2 text-sm">
                      <Plus size={13} className="text-brand-green-700" />
                      <span className="font-semibold w-40 shrink-0 truncate">{e.nombre}</span>
                      <span className="text-muted-foreground text-xs">{e.nif}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{e.dpt} · {e.centro}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-[0.7rem] font-bold uppercase tracking-wide text-brand-pink-700 mb-1.5">
                  Bajas
                </h4>
                <div className="divide-y divide-border rounded-lg border border-border bg-background">
                  {DIFF.bajas.map((e) => (
                    <div key={e.nif} className="flex items-center gap-3 px-3 py-2 text-sm">
                      <Minus size={13} className="text-brand-pink-700" />
                      <span className="font-semibold w-40 shrink-0 truncate">{e.nombre}</span>
                      <span className="text-muted-foreground text-xs">{e.nif}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{e.motivo}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-[0.7rem] font-bold uppercase tracking-wide text-brand-violet-700 mb-1.5">
                  Cambios
                </h4>
                <div className="divide-y divide-border rounded-lg border border-border bg-background">
                  {DIFF.cambios.map((e) => (
                    <div key={e.nif} className="flex items-center gap-3 px-3 py-2 text-sm">
                      <RefreshCcw size={13} className="text-brand-violet-700" />
                      <span className="font-semibold w-40 shrink-0 truncate">{e.nombre}</span>
                      <span className="text-muted-foreground text-xs">{e.nif}</span>
                      <span className="text-xs text-foreground ml-auto">{e.cambio}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex justify-end gap-2 mt-5 pt-4 border-t border-border">
              <Button variant="ghost" onClick={() => setUploaded(false)}>Descartar</Button>
              <Button variant="primary">Aplicar cambios (218 filas)</Button>
            </div>
          </Card>

          <Quote tone="violet">
            Los <strong>datos clínicos no se cruzan por NIF</strong> sin consentimiento del empleado.
            La plantilla sólo matricula a las personas en acciones; lo que cada empleado responda
            luego a la evaluación queda cifrado con su propia clave.
          </Quote>
        </>
      )}
    </div>
  );
}

import { FileText, Download, AlertTriangle, Info } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { departments, tenant } from "@/lib/mock/tenant";
import { factorByDepartment, factorLabels, riskColor, riskLabel } from "@/lib/mock/factors";
import type { FactorId } from "@/lib/mock/types";
import { cn } from "@/lib/cn";

const FACTORS_ORDER: FactorId[] = [
  "carga_mental",
  "exigencias",
  "control",
  "apoyo",
  "relaciones",
  "reconocimiento",
];

export default function PrlMapaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`§6.10 · Mapa de riesgo · ${tenant.razonSocial}`}
        title={
          <>
            Riesgo psicosocial <span className="bg-gradient-text bg-clip-text text-transparent">por departamento</span>
          </>
        }
        description={
          <>
            Evaluación de <strong>128 empleados</strong> completada. Los grupos con menos
            de 5 personas quedan ocultos por k-anonimity. Base metodológica: CoPsoQ-istas21
            versión reducida MVP.
          </>
        }
        right={
          <>
            <Button variant="outline" size="sm">
              <Download size={13} /> CSV
            </Button>
            <Button variant="primary" size="sm" href="/prl/informe">
              <FileText size={14} /> Generar informe PRL
            </Button>
          </>
        }
      />

      {/* Alerta de focos críticos */}
      <Card accent="pink">
        <div className="flex gap-3 items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-pink-100">
            <AlertTriangle className="text-brand-pink-700" size={18} />
          </div>
          <div className="flex-1">
            <CardEyebrow>Focos críticos detectados</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5">3 puntos calientes requieren plan de intervención</h3>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                • <strong>Carga mental</strong> alta en <strong>Customer Success</strong> (74/100) y <strong>Ventas</strong> (71/100).
              </li>
              <li>
                • <strong>Exigencias emocionales</strong> altas en <strong>RRHH</strong> (74/100) — priorizar apoyo psicológico.
              </li>
              <li>
                • <strong>Apoyo social</strong> bajo percibido en <strong>Marketing</strong> (35/100) — revisar liderazgo.
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Heatmap */}
      <Card>
        <div className="mb-4 flex items-start justify-between flex-wrap gap-3">
          <div>
            <CardEyebrow>Heatmap factor × departamento</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5">Intensidad por factor · 0–100 (100 = mayor riesgo)</h3>
          </div>
          <div className="flex gap-1.5 text-[0.65rem] items-center">
            <span className="text-muted-foreground font-semibold">Escala:</span>
            <span className="h-5 px-2 flex items-center rounded bg-brand-green-100 text-brand-green-800 font-bold">Bajo</span>
            <span className="h-5 px-2 flex items-center rounded bg-brand-yellow-100 text-brand-yellow-900 font-bold">Medio</span>
            <span className="h-5 px-2 flex items-center rounded bg-brand-pink-100 text-brand-pink-800 font-bold">M-A</span>
            <span className="h-5 px-2 flex items-center rounded bg-brand-pink-200 text-brand-pink-900 font-bold">Alto</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-separate border-spacing-1">
            <thead>
              <tr>
                <th className="text-left text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground pb-2 pr-2">
                  Departamento · Centro
                </th>
                {FACTORS_ORDER.map((fid) => (
                  <th
                    key={fid}
                    className="text-center text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground pb-2 min-w-[90px]"
                  >
                    {factorLabels[fid].short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {factorByDepartment.map((row) => {
                const dpt = departments.find((d) => d.id === row.departmentId);
                if (!dpt) return null;
                const hidden = Object.values(row.scores).every((v) => v === null);
                return (
                  <tr key={row.departmentId}>
                    <td className="text-sm pr-2 py-1 align-middle">
                      <div className="font-semibold">{dpt.nombre}</div>
                      <div className="text-xs text-muted-foreground">
                        {dpt.centro} · {dpt.empleados}p
                      </div>
                    </td>
                    {FACTORS_ORDER.map((fid) => {
                      const v = row.scores[fid];
                      return (
                        <td key={fid} className="align-middle">
                          <div
                            className={cn(
                              "flex h-12 items-center justify-center rounded-lg text-sm font-bold tabular-nums",
                              riskColor(v),
                            )}
                            title={hidden ? "Grupo oculto · <5 personas" : `${factorLabels[fid].label}: ${riskLabel(v)}`}
                          >
                            {v === null ? "—" : v}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
          <Info size={13} className="shrink-0 mt-0.5" />
          <p>
            Legal · grupo con menos de 5 personas oculto automáticamente.
            Ninguna casilla del heatmap permite re-identificar a un empleado individual.
          </p>
        </div>
      </Card>

      {/* Plan de intervención */}
      <Card accent="violet">
        <div className="flex items-center justify-between mb-2 flex-wrap gap-3">
          <div>
            <CardEyebrow>Plan de intervención</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5">Medidas recomendadas</h3>
          </div>
          <Chip tone="muted">3 borradores · no publicados</Chip>
        </div>

        <div className="space-y-2 mt-3">
          <div className="flex items-start gap-3 rounded-lg border border-border p-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-pink-100 text-brand-pink-800 text-xs font-bold shrink-0">
              1
            </span>
            <div className="flex-1">
              <div className="font-semibold text-sm">Workshop grupal · Customer Success Madrid</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Acción formativa NC-SM-01 (Gestión del estrés) + sesión presencial de 90 min con psicólogo colegiado.
              </div>
            </div>
            <Chip tone="violet">Workshop</Chip>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-border p-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-yellow-100 text-brand-yellow-800 text-xs font-bold shrink-0">
              2
            </span>
            <div className="flex-1">
              <div className="font-semibold text-sm">Revisión de carga · RRHH</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Coordinación con dirección para redistribución de tareas emocionales.
              </div>
            </div>
            <Chip tone="yellow">Organizativa</Chip>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-border p-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-green-100 text-brand-green-800 text-xs font-bold shrink-0">
              3
            </span>
            <div className="flex-1">
              <div className="font-semibold text-sm">Formación liderazgo · Marketing</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Acción NC-LD-04 (Liderazgo consciente) asignada al manager del área.
              </div>
            </div>
            <Chip tone="green">Formación</Chip>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <Button variant="primary" size="sm">Publicar plan</Button>
          <Button variant="ghost" size="sm">Editar medidas</Button>
          <span className="text-xs text-muted-foreground ml-auto">
            Plan de intervención auto-sugerido disponible en v2 (RAG).
          </span>
        </div>
      </Card>
    </div>
  );
}

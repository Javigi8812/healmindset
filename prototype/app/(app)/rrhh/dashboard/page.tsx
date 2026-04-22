import { TrendingUp, Users, Clock, Euro, Eye, ShieldCheck, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Quote } from "@/components/ui/quote";
import { kpis, temasTop, evolucion } from "@/lib/mock/dashboard-kpis";
import { getAction } from "@/lib/mock/content";
import { tenant, departments } from "@/lib/mock/tenant";

function pct(v: number) {
  return `${Math.round(v * 100)}%`;
}

function euro(v: number) {
  return v.toLocaleString("es-ES") + " €";
}

export default function RrhhDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`§6.9 · Dashboard · ${tenant.razonSocial}`}
        title={
          <>
            Campaña Q2 2026 · <span className="bg-gradient-text bg-clip-text text-transparent">en curso</span>
          </>
        }
        description={
          <>
            Métricas agregadas de engagement, FUNDAE y cumplimiento PRL.
            Siempre con <strong>k-anonimity ≥ 5</strong>: ningún grupo menor se muestra.
          </>
        }
        right={
          <>
            <Chip tone="green">
              <ShieldCheck size={11} /> k-anonimity ≥ 5
            </Chip>
            <Button variant="outline" size="sm">Exportar CSV</Button>
          </>
        }
      />

      {/* KPIs principales */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          eyebrow="Activación"
          value={pct(kpis.activacion)}
          label={`${kpis.evaluacionesCompletadas} / ${kpis.invitados} empleados completaron evaluación`}
        />
        <StatCard
          eyebrow="Completion rate · mes"
          value={pct(kpis.completionRate)}
          label="≥1 píldora completada entre invitados activos"
        />
        <StatCard
          eyebrow="Horas acreditadas"
          value={`${kpis.horasAcreditadas} h`}
          label="FUNDAE · con firma eIDAS y trazabilidad"
        />
        <StatCard
          eyebrow="€ bonificables estimados"
          value={euro(kpis.euroBonificableEstimado)}
          label={`Efectivos tras SEPE: ${euro(kpis.euroBonificadoEfectivo)} · pendiente tramitación`}
          tone="accent"
        />
      </div>

      {/* Evolución semanal + temas top */}
      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardEyebrow>Evolución · últimas 6 semanas</CardEyebrow>
              <h3 className="text-lg font-bold mt-0.5">Activación vs. completion</h3>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-violet-600" />
                Activación
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-green-500" />
                Completion
              </span>
            </div>
          </div>

          {/* Mini chart SVG */}
          <svg viewBox="0 0 400 150" className="w-full h-32">
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <line
                key={g}
                x1="30"
                x2="390"
                y1={20 + g * 110}
                y2={20 + g * 110}
                stroke="hsl(var(--border))"
                strokeDasharray={g === 0 || g === 1 ? "0" : "3 3"}
              />
            ))}
            {/* Labels Y */}
            {[0, 0.5, 1].map((g) => (
              <text
                key={g}
                x="26"
                y={22 + (1 - g) * 110}
                fontSize="9"
                fill="hsl(var(--muted-foreground))"
                textAnchor="end"
              >
                {Math.round(g * 100)}
              </text>
            ))}
            {/* Activación line */}
            <polyline
              fill="none"
              stroke="hsl(var(--brand-violet-600))"
              strokeWidth="2"
              strokeLinejoin="round"
              points={evolucion
                .map((p, i) => `${30 + (i * 360) / (evolucion.length - 1)},${130 - p.activacion * 110}`)
                .join(" ")}
            />
            {/* Completion line */}
            <polyline
              fill="none"
              stroke="hsl(var(--brand-green-500))"
              strokeWidth="2"
              strokeLinejoin="round"
              points={evolucion
                .map((p, i) => `${30 + (i * 360) / (evolucion.length - 1)},${130 - p.completion * 110}`)
                .join(" ")}
            />
            {/* Puntos + labels X */}
            {evolucion.map((p, i) => {
              const x = 30 + (i * 360) / (evolucion.length - 1);
              return (
                <g key={p.semana}>
                  <circle cx={x} cy={130 - p.activacion * 110} r="3" fill="hsl(var(--brand-violet-600))" />
                  <circle cx={x} cy={130 - p.completion * 110} r="3" fill="hsl(var(--brand-green-500))" />
                  <text x={x} y="145" fontSize="9" fill="hsl(var(--muted-foreground))" textAnchor="middle">
                    {p.semana}
                  </text>
                </g>
              );
            })}
          </svg>
        </Card>

        <Card>
          <CardEyebrow>Temas más consumidos</CardEyebrow>
          <h3 className="text-lg font-bold mt-0.5 mb-3">Top 5 píldoras</h3>
          <div className="space-y-2">
            {temasTop.map((t) => {
              const a = getAction(t.accionSlug);
              if (!a) return null;
              return (
                <div key={t.accionSlug} className="flex items-center gap-3 border-t border-border pt-2 first:border-t-0 first:pt-0">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{a.denominacion}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <Eye size={11} />
                      <span>{t.views} vistas</span>
                      <span>·</span>
                      <span>Completion {pct(t.completion)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Desglose por departamento */}
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <CardEyebrow>Desglose por departamento · k-anonimity ≥ 5</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5">Participación por equipo</h3>
          </div>
          <Chip tone="muted">Grupos &lt;5 ocultos</Chip>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground border-b border-border">
                <th className="py-2 pr-3">Departamento</th>
                <th className="py-2 px-3">Centro</th>
                <th className="py-2 px-3 text-right">Plantilla</th>
                <th className="py-2 px-3 text-right">Invitados</th>
                <th className="py-2 px-3 text-right">Activación</th>
                <th className="py-2 px-3 text-right">Completion</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d) => {
                const hidden = d.empleados < 5;
                const activacion = hidden ? null : 0.45 + Math.random() * 0.35;
                const completion = hidden ? null : 0.3 + Math.random() * 0.3;
                return (
                  <tr key={d.id} className="border-b border-border last:border-b-0">
                    <td className="py-2 pr-3 font-semibold">{d.nombre}</td>
                    <td className="py-2 px-3 text-muted-foreground">{d.centro}</td>
                    <td className="py-2 px-3 text-right tabular-nums">{d.empleados}</td>
                    {hidden ? (
                      <td colSpan={3} className="py-2 px-3 text-right">
                        <Chip tone="muted">
                          <AlertTriangle size={10} /> Oculto · &lt; 5 personas
                        </Chip>
                      </td>
                    ) : (
                      <>
                        <td className="py-2 px-3 text-right tabular-nums">{Math.floor(d.empleados * 0.92)}</td>
                        <td className="py-2 px-3 text-right tabular-nums text-brand-green-700 font-semibold">
                          {pct(activacion!)}
                        </td>
                        <td className="py-2 px-3 text-right tabular-nums">{pct(completion!)}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Quote>
        La <strong>privacidad del empleado es columna vertebral del producto</strong>.
        Si un grupo baja de 5 personas se oculta automáticamente — ningún cliente puede re-identificar
        a nadie, aunque quisiera.
      </Quote>
    </div>
  );
}

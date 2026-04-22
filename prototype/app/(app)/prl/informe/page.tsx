import { Download, FileText, Hash, Clock, Stamp, Shield, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Quote } from "@/components/ui/quote";
import { tenant } from "@/lib/mock/tenant";

const INFORME_META = {
  version: "v1.2",
  hash: "sha256:8a91f03b7d4e2c1f5a8d9b0c4e6f1a2b3c5d7e9f01234567",
  generadoAt: "2026-04-22 14:38 UTC",
  tecnicoPrl: "Carlos Ruiz · Nº colegiado 03821",
  responsable: "Ana García · HR Director",
  muestra: "128 / 218 empleados (58,7%)",
};

const SECCIONES = [
  {
    id: "s1",
    titulo: "Metodología y muestra",
    descripcion: "CoPsoQ-istas21 versión reducida + ítems FPSICO seleccionados. Participación voluntaria con consentimiento informado explícito.",
    items: [
      "Cuestionario digital de 12 ítems agregados en 6 ejes psicosociales",
      "128 evaluaciones completadas · 218 empleados invitados (58,7%)",
      "Ventana de recogida: 1 abril 2026 – 20 abril 2026",
      "Ritmo de respuesta: 15 min promedio · respuestas cifradas field-level",
    ],
  },
  {
    id: "s2",
    titulo: "Resultados por factor psicosocial",
    descripcion: "Análisis agregado de los 6 factores, con desglose por departamento (≥5 personas).",
    items: [
      "Carga mental — nivel medio-alto generalizado, foco en CS y Ventas",
      "Exigencias emocionales — alto en RRHH y Ventas",
      "Control — medio, margen de mejora en Operaciones",
      "Apoyo social — bajo en Marketing (requiere revisión liderazgo)",
      "Relaciones — bajo riesgo general (favorable)",
      "Reconocimiento — medio, algunas diferencias por centro",
    ],
  },
  {
    id: "s3",
    titulo: "Plan de intervención propuesto",
    descripcion: "Medidas preventivas específicas por área. Mezcla de formación FUNDAE, acciones organizativas y apoyo psicológico.",
    items: [
      "3 medidas de formación bonificable FUNDAE",
      "2 medidas organizativas (redistribución carga, revisión procesos)",
      "1 medida de apoyo directo (workshop con psicólogo colegiado)",
      "Vinculación 1-a-1 con acciones formativas del catálogo",
    ],
  },
  {
    id: "s4",
    titulo: "Seguimiento y revisión",
    descripcion: "Calendarización y métricas de control para la próxima evaluación.",
    items: [
      "Re-evaluación parcial en mes 6 (cohorte crítica)",
      "Re-evaluación completa anual — abril 2027",
      "Dashboard PRL con KPIs de evolución por factor",
      "Auditoría interna de expedientes FUNDAE cada 6 meses",
    ],
  },
];

export default function InformePrlPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.11 · Informe PRL psicosocial · AUDITABLE"
        title="Informe de evaluación psicosocial Q2 2026"
        description={`${tenant.razonSocial} · ${tenant.cif} · formato auditor-friendly conforme a los criterios que la ITSS espera.`}
        right={
          <>
            <Button variant="outline" size="sm">
              <FileText size={13} /> Ver Word
            </Button>
            <Button variant="primary" size="sm">
              <Download size={14} /> Descargar PDF firmado
            </Button>
          </>
        }
      />

      {/* Metadata de integridad */}
      <div className="grid gap-3 md:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-wide">
            <Stamp size={11} /> Versión
          </div>
          <div className="mt-1 font-bold tabular-nums">{INFORME_META.version}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-wide">
            <Hash size={11} /> Hash SHA-256
          </div>
          <div className="mt-1 font-mono text-xs tabular-nums truncate">{INFORME_META.hash}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-wide">
            <Clock size={11} /> Generado
          </div>
          <div className="mt-1 text-xs tabular-nums">{INFORME_META.generadoAt}</div>
        </Card>
        <Card className="p-4 bg-brand-green-50 border-brand-green-200">
          <div className="flex items-center gap-2 text-xs text-brand-green-800 font-bold uppercase tracking-wide">
            <Shield size={11} /> Estado
          </div>
          <div className="mt-1 font-bold text-brand-green-700">Firmado eIDAS</div>
        </Card>
      </div>

      {/* Preview del informe */}
      <Card className="p-0 overflow-hidden">
        {/* Portada simulada */}
        <div className="bg-gradient-hero-v p-8 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-brand-violet-800">
                Informe de evaluación psicosocial
              </div>
              <h2 className="text-2xl font-extrabold mt-1 tracking-tight">
                {tenant.razonSocial}
              </h2>
              <div className="text-sm text-neutral-700 mt-0.5">
                CIF {tenant.cif} · {tenant.empleadosTotal} empleados · Q2 2026
              </div>
            </div>
            <div
              className="h-14 w-14 rounded-xl shadow-md"
              style={{ background: "var(--gradient-logo)" }}
            />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-6 text-xs">
            <div>
              <div className="text-neutral-600 font-bold uppercase tracking-wide">Técnico PRL</div>
              <div className="text-neutral-900 font-semibold mt-0.5">{INFORME_META.tecnicoPrl}</div>
            </div>
            <div>
              <div className="text-neutral-600 font-bold uppercase tracking-wide">Responsable empresa</div>
              <div className="text-neutral-900 font-semibold mt-0.5">{INFORME_META.responsable}</div>
            </div>
            <div>
              <div className="text-neutral-600 font-bold uppercase tracking-wide">Muestra</div>
              <div className="text-neutral-900 font-semibold mt-0.5">{INFORME_META.muestra}</div>
            </div>
          </div>
        </div>

        {/* Secciones del informe */}
        <div className="p-6 space-y-5">
          {SECCIONES.map((sec, i) => (
            <div key={sec.id}>
              <div className="flex items-center gap-2 mb-1">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-violet-100 text-brand-violet-800 text-xs font-bold">
                  {i + 1}
                </span>
                <h3 className="text-base font-bold">{sec.titulo}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2 pl-8">
                {sec.descripcion}
              </p>
              <ul className="pl-8 space-y-1 text-sm">
                {sec.items.map((it, j) => (
                  <li key={j} className="flex gap-2">
                    <CheckCircle2 size={13} className="text-brand-green-700 shrink-0 mt-0.5" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Sellos de firma */}
        <div className="border-t border-border bg-muted/30 p-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-dashed border-brand-violet-300 p-4 bg-brand-violet-50/50">
            <div className="text-xs font-bold uppercase tracking-wide text-brand-violet-800 mb-1">
              Firmado por · Técnico PRL
            </div>
            <div className="font-semibold">{INFORME_META.tecnicoPrl}</div>
            <div className="text-xs text-muted-foreground mt-1 font-mono">
              eIDAS · {INFORME_META.generadoAt}
            </div>
          </div>
          <div className="rounded-xl border border-dashed border-brand-green-300 p-4 bg-brand-green-50/50">
            <div className="text-xs font-bold uppercase tracking-wide text-brand-green-800 mb-1">
              Firmado por · Responsable empresa
            </div>
            <div className="font-semibold">{INFORME_META.responsable}</div>
            <div className="text-xs text-muted-foreground mt-1 font-mono">
              eIDAS · {INFORME_META.generadoAt}
            </div>
          </div>
        </div>
      </Card>

      <Quote tone="yellow">
        <strong>Formato auditor-friendly.</strong> Este informe cumple con los criterios que la ITSS
        espera: metodología documentada, muestra suficiente, análisis por factor, plan de medidas y
        seguimiento calendarizado. Exportable, descargable y vinculado a los expedientes FUNDAE
        de las acciones formativas que lo implementan.
      </Quote>
    </div>
  );
}

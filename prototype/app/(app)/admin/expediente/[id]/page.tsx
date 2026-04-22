import Link from "next/link";
import { ChevronLeft, FileText, FileArchive, FileCode, FileSpreadsheet, Hash, Clock, CheckCircle2, Download, Shield, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Quote } from "@/components/ui/quote";
import { tenant } from "@/lib/mock/tenant";
import { catalog } from "@/lib/mock/content";

const ARTEFACTOS = [
  {
    nombre: "Expediente de acción formativa",
    formato: "PDF + JSON",
    trigger: "Al abrir la acción en la campaña",
    icon: FileText,
    estado: "generado" as const,
  },
  {
    nombre: "Listado de alumnos con datos laborales",
    formato: "CSV + PDF firmado",
    trigger: "Al matricular la primera tanda",
    icon: FileSpreadsheet,
    estado: "generado" as const,
  },
  {
    nombre: "Material didáctico descargable",
    formato: "PDF + enlaces CDN",
    trigger: "En publicación de la acción",
    icon: FileArchive,
    estado: "generado" as const,
  },
  {
    nombre: "Guía del alumno",
    formato: "PDF",
    trigger: "En publicación",
    icon: FileText,
    estado: "generado" as const,
  },
  {
    nombre: "Prueba de evaluación final",
    formato: "JSON versionado · banco preguntas",
    trigger: "En publicación",
    icon: FileCode,
    estado: "generado" as const,
  },
  {
    nombre: "Control de asistencia y progreso",
    formato: "Log append-only (hash chain)",
    trigger: "En vivo durante consumo",
    icon: CheckCircle2,
    estado: "en_curso" as const,
  },
  {
    nombre: "Nota y tiempo por alumno",
    formato: "Fila en tabla Enrollment",
    trigger: "Al completar cada acción",
    icon: Users,
    estado: "en_curso" as const,
  },
  {
    nombre: "Firma digital de matrícula y finalización",
    formato: "PDF con sello eIDAS · Signaturit",
    trigger: "En los eventos de firma",
    icon: Shield,
    estado: "en_curso" as const,
  },
  {
    nombre: "Fichero XML para SEPE",
    formato: "XML validado contra esquema oficial",
    trigger: "Al cerrar la acción",
    icon: FileCode,
    estado: "pendiente" as const,
  },
  {
    nombre: "Expediente completo en ZIP",
    formato: "ZIP con toda la documentación",
    trigger: "A demanda (botón)",
    icon: FileArchive,
    estado: "pendiente" as const,
  },
];

function estadoChip(e: "generado" | "en_curso" | "pendiente") {
  if (e === "generado") return { tone: "green" as const, label: "Generado" };
  if (e === "en_curso") return { tone: "violet" as const, label: "En curso" };
  return { tone: "muted" as const, label: "Al cierre" };
}

export default function ExpedientePage({ params }: { params: { id: string } }) {
  const accion = catalog[0]; // gestion-estres como demo

  return (
    <div className="space-y-6">
      <Link
        href="/admin/propuesta"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft size={14} /> Admin
      </Link>

      <PageHeader
        eyebrow={`§6.12 · Expediente FUNDAE · ${params.id}`}
        title={
          <>
            {accion.denominacion} · <span className="bg-gradient-text bg-clip-text text-transparent">100% auto-generado</span>
          </>
        }
        description={
          <>
            Tenant: <strong>{tenant.razonSocial}</strong> · código acción{" "}
            <strong>{accion.codigo}</strong> · modalidad {accion.modalidad} · {accion.horas} h.
            Todos los artefactos se generan automáticamente sin intervención humana.
          </>
        }
        right={
          <>
            <Button variant="outline" size="sm">
              <FileCode size={13} /> XML SEPE
            </Button>
            <Button variant="primary" size="sm">
              <FileArchive size={14} /> Descargar ZIP completo
            </Button>
          </>
        }
      />

      {/* Metadata */}
      <div className="grid gap-3 md:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <Users size={11} /> Alumnos matriculados
          </div>
          <div className="mt-1 text-2xl font-extrabold tabular-nums">128</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <CheckCircle2 size={11} /> Completados
          </div>
          <div className="mt-1 text-2xl font-extrabold tabular-nums text-brand-green-700">94</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <Shield size={11} /> Firmas eIDAS
          </div>
          <div className="mt-1 text-2xl font-extrabold tabular-nums">188</div>
        </Card>
        <Card className="p-4 bg-brand-green-50 border-brand-green-200">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-green-800">
            <Hash size={11} /> Integridad
          </div>
          <div className="mt-1 text-sm font-bold text-brand-green-700">Hash chain válido</div>
        </Card>
      </div>

      {/* Lista de artefactos */}
      <Card>
        <CardEyebrow>§7 del spec · artefactos FUNDAE generados</CardEyebrow>
        <h3 className="text-lg font-bold mt-0.5 mb-4">
          Los 10 documentos que pide auditoría — <span className="text-brand-green-700">todos disponibles</span>
        </h3>

        <div className="space-y-2">
          {ARTEFACTOS.map((a, i) => {
            const Icon = a.icon;
            const est = estadoChip(a.estado);
            return (
              <div
                key={i}
                className="flex items-center gap-4 rounded-xl border border-border bg-background p-3 hover:bg-muted/40 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-violet-100 text-brand-violet-800 shrink-0">
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold">{a.nombre}</span>
                    <Chip tone={est.tone}>{est.label}</Chip>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    <span className="font-semibold">{a.formato}</span> · {a.trigger}
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download size={13} /> Ver
                </Button>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Audit log */}
      <Card>
        <CardEyebrow>Audit log · append-only + hash chain</CardEyebrow>
        <h3 className="text-lg font-bold mt-0.5 mb-3">Últimos eventos registrados</h3>
        <div className="font-mono text-xs space-y-1.5">
          {[
            { ts: "2026-04-22 14:38:12Z", actor: "ana.garcia@acmecorp.es", accion: "report.generate",      entidad: "ReportPRL/q2-2026" },
            { ts: "2026-04-22 14:30:05Z", actor: "laura.martin@acmecorp.es",accion: "enrollment.complete", entidad: "Enrollment/e1-ne-sm-01" },
            { ts: "2026-04-22 14:29:47Z", actor: "laura.martin@acmecorp.es",accion: "signature.eidas",     entidad: "Signature/sig-98234" },
            { ts: "2026-04-22 14:28:30Z", actor: "laura.martin@acmecorp.es",accion: "evaluation.final",    entidad: "Enrollment/e1-ne-sm-01" },
            { ts: "2026-04-22 12:15:02Z", actor: "ana.garcia@acmecorp.es", accion: "campaign.launch",     entidad: "Campaign/q2-2026" },
          ].map((e, i) => (
            <div key={i} className="flex items-baseline gap-3 py-1 border-t border-border first:border-t-0 first:pt-0">
              <Clock size={10} className="text-muted-foreground shrink-0" />
              <span className="text-muted-foreground tabular-nums shrink-0">{e.ts}</span>
              <span className="font-bold text-brand-violet-700 shrink-0">{e.accion}</span>
              <span className="text-foreground/70 shrink-0">{e.actor}</span>
              <span className="text-muted-foreground truncate">{e.entidad}</span>
            </div>
          ))}
        </div>
      </Card>

      <Quote>
        <strong>Integridad verificable.</strong> Cada modificación relevante queda encadenada con
        hash SHA-256 del evento anterior. Un auditor FUNDAE o ITSS puede reconstruir cualquier
        expediente con timestamps, firmas y la secuencia completa de cambios.
      </Quote>
    </div>
  );
}

import { Download, FileArchive, Send, MessageSquare, Clock, CheckCircle2, AlertCircle, Archive } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Quote } from "@/components/ui/quote";
import { clientesGestoriaDemo } from "@/lib/mock/tenant";
import { cn } from "@/lib/cn";

function estadoTone(estado: string) {
  if (estado === "Tramitado") return "green" as const;
  if (estado === "Cierre próximo") return "yellow" as const;
  return "violet" as const;
}

export default function GestoriaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.13 · App gestoría FUNDAE · subdominio gestorias.newco.es"
        title={
          <>
            Formalia Gestoría <span className="bg-gradient-text bg-clip-text text-transparent">· 5 clientes activos</span>
          </>
        }
        description={
          <>
            Vista separada y con permisos aislados. Acceso a los expedientes FUNDAE de tus
            clientes · sin acceso a datos clínicos individuales.
          </>
        }
        right={
          <>
            <Button variant="outline" size="sm">
              <Archive size={13} /> Descarga masiva
            </Button>
            <Button variant="primary" size="sm">
              <Send size={13} /> Enviar a SEPE
            </Button>
          </>
        }
      />

      {/* Alertas de cierre */}
      <Card accent="yellow">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow-100 shrink-0">
            <AlertCircle className="text-brand-yellow-800" size={18} />
          </div>
          <div className="flex-1">
            <CardEyebrow>Próximos cierres fiscales</CardEyebrow>
            <h3 className="text-base font-bold mt-0.5">2 clientes cierran trimestre en 18 días</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Byteworks Tech y Eduma Educación deben tramitar SEPE antes del 30 de junio.
              Expedientes listos para descarga.
            </p>
          </div>
        </div>
      </Card>

      {/* Tabla de clientes */}
      <Card>
        <CardEyebrow>Cartera de clientes</CardEyebrow>
        <h3 className="text-lg font-bold mt-0.5 mb-4">Estado de expedientes FUNDAE</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground border-b border-border">
                <th className="py-2 pr-3">Cliente</th>
                <th className="py-2 px-3 text-right">Plantilla</th>
                <th className="py-2 px-3">Plan</th>
                <th className="py-2 px-3">Estado expediente</th>
                <th className="py-2 px-3 text-right">Acciones completas</th>
                <th className="py-2 px-3">Documentos</th>
              </tr>
            </thead>
            <tbody>
              {clientesGestoriaDemo.map((c) => (
                <tr key={c.id} className="border-b border-border last:border-b-0 hover:bg-muted/30">
                  <td className="py-3 pr-3">
                    <div className="font-semibold">{c.nombre}</div>
                    <div className="text-xs text-muted-foreground">ID · {c.id}</div>
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums">{c.empleados}</td>
                  <td className="py-3 px-3">
                    <Chip tone="muted">Pack {c.plan}</Chip>
                  </td>
                  <td className="py-3 px-3">
                    <Chip tone={estadoTone(c.estadoExpediente)}>
                      {c.estadoExpediente === "Tramitado" && <CheckCircle2 size={11} />}
                      {c.estadoExpediente === "Cierre próximo" && <Clock size={11} />}
                      {c.estadoExpediente}
                    </Chip>
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums">
                    {Math.round(c.empleados * 0.32)} / {Math.round(c.empleados * 0.6)}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex gap-1.5">
                      <Button variant="outline" size="sm">
                        <FileArchive size={12} /> ZIP
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download size={12} /> XML
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Bandeja de mensajes */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <div>
            <CardEyebrow>Soporte · NewCo</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5">Canal directo por expediente</h3>
          </div>
          <Chip tone="muted">3 mensajes</Chip>
        </div>

        <div className="space-y-2">
          {[
            {
              cliente: "RetailCo Ibérica",
              ts: "hace 2 h",
              texto: "¿Podemos añadir la acción de liderazgo al expediente XL-24?",
              newco: false,
            },
            {
              cliente: "Byteworks Tech",
              ts: "hace 1 día",
              texto: "Generado XML SEPE 2026-Q1 · validado contra esquema oficial. Listo para envío.",
              newco: true,
            },
            {
              cliente: "Acme Corp",
              ts: "hace 3 días",
              texto: "Simulacro de auditoría mes 6 completado · 0 hallazgos críticos.",
              newco: true,
            },
          ].map((m, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-3 rounded-lg p-3 border",
                m.newco ? "border-brand-violet-200 bg-brand-violet-50/40" : "border-border bg-background",
              )}
            >
              <MessageSquare
                size={15}
                className={m.newco ? "text-brand-violet-700 mt-0.5" : "text-muted-foreground mt-0.5"}
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm">{m.cliente}</span>
                  <div className="flex items-center gap-1.5">
                    {m.newco && <Chip tone="violet">NewCo</Chip>}
                    <span className="text-xs text-muted-foreground">{m.ts}</span>
                  </div>
                </div>
                <p className="text-sm text-foreground/85 mt-1">{m.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Quote tone="violet">
        La gestoría <strong>nunca ve datos clínicos individuales</strong>. Sólo accede a los
        expedientes FUNDAE: listado de alumnos con datos laborales, evaluaciones finales
        (nota, no contenido), firmas eIDAS, material didáctico y XML SEPE. El control plane está
        totalmente separado del resto del sistema.
      </Quote>
    </div>
  );
}

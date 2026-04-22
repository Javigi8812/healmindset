"use client";

import * as React from "react";
import Link from "next/link";
import { Shield, Clock, Lock, Check, Mail } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { tenant } from "@/lib/mock/tenant";
import { currentEmployee } from "@/lib/mock/employees";

type Consent = {
  id: string;
  obligatorio: boolean;
  titulo: string;
  detalle: string;
  finalidad: string;
};

const CONSENTIMIENTOS: Consent[] = [
  {
    id: "eval",
    obligatorio: true,
    titulo: "Evaluación psicosocial",
    finalidad: "Generar tu perfil individual de factores psicosociales.",
    detalle:
      "Respondes un cuestionario de 30–40 preguntas (~15 min). Tus respuestas quedan cifradas con una clave derivada de tu contraseña. Ni el DBA ni NewCo pueden leerlas.",
  },
  {
    id: "plan",
    obligatorio: true,
    titulo: "Plan formativo personalizado",
    finalidad: "Recomendarte 4–8 acciones formativas según tu perfil.",
    detalle:
      "Un árbol de decisión determinista (no ML en esta versión) selecciona contenidos del catálogo de Acme Corp según tu resultado.",
  },
  {
    id: "agregado",
    obligatorio: false,
    titulo: "Datos agregados anónimos para benchmark interno",
    finalidad: "Mejorar el catálogo y comparativas internas de NewCo.",
    detalle:
      "Contribuyes a métricas agregadas (cohortes ≥5) sin ningún dato que permita reidentificarte. Puedes retirar este consentimiento cuando quieras.",
  },
];

export default function InvitacionPage() {
  const [values, setValues] = React.useState<Record<string, boolean>>({
    eval: false,
    plan: false,
    agregado: false,
  });
  const canContinue = values.eval && values.plan;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.3 · Invitación + Consentimientos"
        title={
          <>
            Hola <span className="bg-gradient-text bg-clip-text text-transparent">{currentEmployee.nombre.split(" ")[0]}</span>,<br className="hidden lg:block" /> te damos la bienvenida.
          </>
        }
        description={
          <>
            <strong>{tenant.razonSocial}</strong> te invita a participar en un programa de
            <strong> gestión del estrés y bienestar emocional</strong>. Antes de empezar,
            necesitamos tu consentimiento explícito sobre qué datos vamos a tratar y para qué.
          </>
        }
      />

      {/* Promesa de privacidad */}
      <Card accent="primary">
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green-100">
            <Shield className="text-brand-green-800" size={22} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-2">Qué ve cada persona sobre tus datos</h3>
            <ul className="grid gap-2 sm:grid-cols-2 text-sm">
              <li className="flex gap-2">
                <Check className="text-brand-green-700 mt-0.5 shrink-0" size={15} />
                <span><strong>Tú</strong> eres el único que ve tus respuestas individuales.</span>
              </li>
              <li className="flex gap-2">
                <Check className="text-brand-green-700 mt-0.5 shrink-0" size={15} />
                <span><strong>RRHH</strong> ve sólo métricas agregadas de cohortes ≥5 personas.</span>
              </li>
              <li className="flex gap-2">
                <Check className="text-brand-green-700 mt-0.5 shrink-0" size={15} />
                <span><strong>PRL</strong> ve riesgo por departamento, nunca individual.</span>
              </li>
              <li className="flex gap-2">
                <Check className="text-brand-green-700 mt-0.5 shrink-0" size={15} />
                <span><strong>NewCo</strong> no ve datos clínicos en claro.</span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground mt-3">
              Puedes descargar o borrar tus datos en cualquier momento desde tu perfil.
              Datos clínicos conservados 4 años (obligación FUNDAE) salvo baja voluntaria anticipada.
            </p>
          </div>
        </div>
      </Card>

      {/* Disclaimer clínico */}
      <div className="flex gap-3 rounded-xl bg-brand-yellow-50 border border-brand-yellow-200 px-4 py-3 text-sm">
        <Lock className="text-brand-yellow-800 shrink-0" size={16} />
        <p className="text-brand-yellow-900 leading-relaxed">
          <strong>Esto es formación, no terapia.</strong> Si en algún momento tus respuestas
          indican un riesgo significativo, te sugeriremos contactar con tu médico de familia
          o servicio de atención sanitaria. Nunca te bloquearemos ni obligaremos.
        </p>
      </div>

      {/* Consentimientos granulares */}
      <section>
        <h2 className="text-xl font-bold mb-3">Consentimientos granulares</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-3xl">
          Puedes aceptar parcialmente. Los dos primeros son necesarios para participar en el programa;
          el tercero es opcional y puedes retirarlo cuando quieras.
        </p>
        <div className="space-y-3">
          {CONSENTIMIENTOS.map((c) => (
            <label
              key={c.id}
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                values[c.id]
                  ? "border-brand-green-400 bg-brand-green-50"
                  : "border-border bg-card hover:bg-muted/40"
              }`}
            >
              <input
                type="checkbox"
                className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]"
                checked={values[c.id]}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [c.id]: e.target.checked }))
                }
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-semibold">{c.titulo}</span>
                  {c.obligatorio ? (
                    <Chip tone="green">Necesario</Chip>
                  ) : (
                    <Chip tone="muted">Opcional</Chip>
                  )}
                </div>
                <p className="text-sm text-foreground/90 mb-1">{c.finalidad}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{c.detalle}</p>
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="flex flex-col-reverse lg:flex-row gap-3 lg:items-center lg:justify-between border-t border-border pt-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock size={14} />
          <span>La evaluación dura ~15 minutos. Puedes pausarla y retomarla en 48h.</span>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" href="/">Cancelar</Button>
          <Button variant="primary" href={canContinue ? "/empleado/evaluacion" : "#"} aria-disabled={!canContinue} className={!canContinue ? "opacity-50 pointer-events-none" : ""}>
            <Mail size={15} />
            Acepto y continúo
          </Button>
        </div>
      </div>
    </div>
  );
}

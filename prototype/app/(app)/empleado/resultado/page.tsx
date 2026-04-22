import { Heart, ArrowRight, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Quote } from "@/components/ui/quote";
import { RadarFactors } from "@/components/radar-factors";
import { myFactors } from "@/lib/mock/factors";
import { cn } from "@/lib/cn";

function nivelColor(nivel: "bajo" | "medio" | "alto") {
  if (nivel === "alto") return "text-brand-pink-700";
  if (nivel === "medio") return "text-brand-yellow-800";
  return "text-brand-green-700";
}
function nivelChipTone(nivel: "bajo" | "medio" | "alto") {
  if (nivel === "alto") return "pink" as const;
  if (nivel === "medio") return "yellow" as const;
  return "green" as const;
}

export default function ResultadoPage() {
  const altos = myFactors.filter((f) => f.nivel === "alto");
  const bajos = myFactors.filter((f) => f.nivel === "bajo");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.4 · Resultado individual"
        title={
          <>
            Tu mapa de <span className="bg-gradient-text bg-clip-text text-transparent">factores psicosociales</span>
          </>
        }
        description="Este resultado es privado. Sólo tú puedes verlo. Tu empresa verá únicamente métricas agregadas de cohortes de 5 o más personas."
      />

      {/* Radar + destacados */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr] items-start">
        <Card className="flex flex-col items-center">
          <CardEyebrow>Tu perfil · {myFactors.length} factores</CardEyebrow>
          <RadarFactors factors={myFactors} size={340} className="mt-2" />
          <p className="mt-3 text-xs text-muted-foreground text-center max-w-xs">
            Valores más altos = mayor carga psicosocial percibida.
            Benchmark normalizado CoPsoQ-istas21 (v.reducida MVP).
          </p>
        </Card>

        <div className="space-y-4">
          <Card accent="pink">
            <div className="flex gap-3 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-pink-100">
                <ShieldAlert className="text-brand-pink-700" size={18} />
              </div>
              <div className="flex-1">
                <CardEyebrow>Requieren atención</CardEyebrow>
                <h3 className="text-lg font-bold mt-0.5 mb-2">
                  Carga mental alta + exigencias emocionales altas
                </h3>
                <p className="text-sm text-foreground/85">
                  Tu perfil sugiere niveles altos de <strong>carga mental</strong> y{" "}
                  <strong>exigencias emocionales</strong>. Son los dos factores que tu plan
                  formativo priorizará.
                </p>
              </div>
            </div>
          </Card>

          <Card accent="primary">
            <div className="flex gap-3 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-100">
                <Heart className="text-brand-green-700" size={18} />
              </div>
              <div className="flex-1">
                <CardEyebrow>Recursos que ya tienes</CardEyebrow>
                <h3 className="text-lg font-bold mt-0.5 mb-2">
                  Buenas relaciones y apoyo social
                </h3>
                <p className="text-sm text-foreground/85">
                  Tus relaciones con el equipo y el apoyo percibido son <strong>tu principal recurso</strong>.
                  El plan los aprovecha para trabajar los puntos altos.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Tabla de factores */}
      <Card>
        <CardEyebrow>Detalle por factor</CardEyebrow>
        <h2 className="text-lg font-bold mt-1 mb-3">Interpretación completa</h2>
        <div className="space-y-2">
          {myFactors.map((f) => (
            <div
              key={f.id}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-t border-border pt-3 first:border-t-0 first:pt-0"
            >
              <div className="sm:w-56 shrink-0">
                <div className="font-semibold">{f.label}</div>
                <div className="text-xs text-muted-foreground">{f.descripcion}</div>
              </div>
              <div className="flex-1 flex items-center gap-3">
                <div className="relative h-1.5 w-full bg-border rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "absolute left-0 top-0 h-full rounded-full",
                      f.nivel === "alto" && "bg-brand-pink-500",
                      f.nivel === "medio" && "bg-brand-yellow-500",
                      f.nivel === "bajo" && "bg-brand-green-500",
                    )}
                    style={{ width: `${f.value}%` }}
                  />
                </div>
                <span className={cn("text-sm font-bold tabular-nums w-10 text-right", nivelColor(f.nivel))}>
                  {f.value}
                </span>
                <Chip tone={nivelChipTone(f.nivel)} className="shrink-0 w-20 justify-center">
                  {f.nivel.toUpperCase()}
                </Chip>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Disclaimer clínico */}
      <Quote tone="violet">
        Este resultado es una <strong>evaluación formativa</strong>, no un diagnóstico clínico.
        Si sientes malestar persistente, habla con tu médico de familia o con el servicio de
        atención sanitaria. NewCo no sustituye atención profesional.
      </Quote>

      {/* CTA */}
      <div className="flex justify-end">
        <Button variant="primary" size="lg" href="/empleado/plan">
          Ver mi plan formativo <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}

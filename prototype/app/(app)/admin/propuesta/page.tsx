"use client";

import * as React from "react";
import { Calculator, FileText, Send, Info } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardEyebrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Quote } from "@/components/ui/quote";

const PACKS = [
  { id: "S",  label: "Essentials",  licencias: 50,    pvp: 6_000,   pvpLic: 120 },
  { id: "M",  label: "Growth",      licencias: 150,   pvp: 15_000,  pvpLic: 100 },
  { id: "L",  label: "Scale",       licencias: 500,   pvp: 40_000,  pvpLic: 80  },
  { id: "XL", label: "Enterprise",  licencias: 1000,  pvp: 95_000,  pvpLic: 95  },
];

const IS_RATE = 0.25;

export default function PropuestaPage() {
  const [empresa, setEmpresa] = React.useState("Nueva Empresa S.L.");
  const [empleados, setEmpleados] = React.useState(200);
  const [salarioMedio, setSalarioMedio] = React.useState(32000);
  const [pack, setPack] = React.useState("M");

  const packSel = PACKS.find((p) => p.id === pack)!;

  // Crédito FUNDAE estimado: 0,6% base salarial anual × ratio de cotización (simplificación para demo)
  const baseCotizacion = empleados * salarioMedio;
  const creditoFundae = Math.round(baseCotizacion * 0.006);

  // Bonificación aplicable: hasta 85% del PVP, limitada por crédito disponible
  const bonifTope = Math.min(packSel.pvp * 0.85, creditoFundae);
  const bonificacion = Math.round(bonifTope);
  const costeBruto = packSel.pvp - bonificacion;
  const deduccionIS = Math.round(costeBruto * IS_RATE);
  const costeNeto = costeBruto - deduccionIS;
  const costeNetoPct = Math.round((costeNeto / packSel.pvp) * 100);

  function euro(v: number) {
    return v.toLocaleString("es-ES") + " €";
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="§6.14 · Generador de propuesta comercial"
        title={
          <>
            Calculadora FUNDAE <span className="bg-gradient-text bg-clip-text text-transparent">honesta</span>
          </>
        }
        description={
          <>
            Introduce los datos del cliente y genera una propuesta con el cálculo real de
            bonificación + deducción IS. Cualquier gestoría puede replicar este cálculo con los
            datos reales del cliente en 10 minutos.
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr] items-start">
        {/* Form inputs */}
        <Card>
          <CardEyebrow>Datos del cliente</CardEyebrow>
          <h3 className="text-lg font-bold mt-0.5 mb-4">Entrada</h3>

          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold mb-1 block">Razón social</span>
              <input
                type="text"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-ring"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm font-semibold mb-1 block">Plantilla</span>
                <input
                  type="number"
                  min="50"
                  value={empleados}
                  onChange={(e) => setEmpleados(parseInt(e.target.value || "0", 10))}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm tabular-nums focus:outline-none focus:border-ring"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-1 block">Salario medio anual</span>
                <input
                  type="number"
                  min="10000"
                  step="500"
                  value={salarioMedio}
                  onChange={(e) => setSalarioMedio(parseInt(e.target.value || "0", 10))}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm tabular-nums focus:outline-none focus:border-ring"
                />
              </label>
            </div>

            <div>
              <span className="text-sm font-semibold mb-1 block">Pack</span>
              <div className="grid grid-cols-4 gap-1.5">
                {PACKS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPack(p.id)}
                    className={`flex flex-col items-center rounded-lg border px-2 py-2.5 text-xs transition-colors ${
                      pack === p.id
                        ? "border-brand-green-400 bg-brand-green-50"
                        : "border-border hover:bg-muted/40"
                    }`}
                  >
                    <span className="text-base font-extrabold">{p.id}</span>
                    <span className="text-muted-foreground">{p.label}</span>
                    <span className="text-[0.65rem] font-semibold tabular-nums mt-1">
                      {p.licencias} lic.
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground flex gap-2">
              <Info size={13} className="shrink-0 mt-0.5" />
              <p>
                Cálculo simplificado para propuesta. En producción, el % exacto bonificable se
                ajusta tras revisión de la gestoría con los TC1 del cliente.
              </p>
            </div>
          </div>
        </Card>

        {/* Cálculo */}
        <div className="space-y-4">
          <Card accent="primary">
            <CardEyebrow>Resultado</CardEyebrow>
            <h3 className="text-lg font-bold mt-0.5 mb-3">Coste neto para {empresa}</h3>

            <div className="space-y-2">
              <RowLine label="PVP Pack" value={euro(packSel.pvp)} bold />
              <RowLine label="Crédito FUNDAE estimado" value={"~" + euro(creditoFundae)} hint="0,6% base salarial" />
              <RowLine label="Bonificación aplicable" value={"-" + euro(bonificacion)} tone="green" />
              <RowLine label="Coste bruto tras FUNDAE" value={euro(costeBruto)} />
              <RowLine label="Deducción IS (25%)" value={"-" + euro(deduccionIS)} tone="green" />
              <div className="border-t border-border pt-2 mt-2">
                <RowLine
                  label="Coste neto final"
                  value={euro(costeNeto)}
                  bold
                  highlight
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between bg-brand-green-100 rounded-xl p-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-brand-green-800">
                  Coste neto / PVP
                </div>
                <div className="text-3xl font-extrabold text-brand-green-800 mt-1">
                  ≈ {costeNetoPct}%
                </div>
              </div>
              <Calculator size={32} className="text-brand-green-800/50" />
            </div>
          </Card>

          <div className="flex flex-wrap gap-2">
            <Button variant="primary">
              <FileText size={14} /> Generar PDF propuesta
            </Button>
            <Button variant="outline">
              <Send size={14} /> Enviar por email
            </Button>
          </div>
        </div>
      </div>

      <Quote tone="violet">
        <strong>El mensaje que aguanta al CFO:</strong> «Hasta un 85% bonificable en TC1 + resto
        deducible al 25% en Impuesto de Sociedades. Coste neto 10–15% del PVP. Tu gestoría puede
        replicar este cálculo con tus datos reales en 10 minutos.»
      </Quote>
    </div>
  );
}

function RowLine({
  label,
  value,
  bold = false,
  highlight = false,
  tone,
  hint,
}: {
  label: string;
  value: string;
  bold?: boolean;
  highlight?: boolean;
  tone?: "green";
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm py-1">
      <div>
        <div className={bold ? "font-bold" : ""}>{label}</div>
        {hint && <div className="text-[0.65rem] text-muted-foreground uppercase tracking-wide font-semibold">{hint}</div>}
      </div>
      <span
        className={`tabular-nums ${bold ? "font-extrabold text-base" : "font-semibold"} ${
          tone === "green" ? "text-brand-green-700" : ""
        } ${highlight ? "bg-gradient-text bg-clip-text text-transparent text-lg" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}

"use client";

import * as React from "react";
import { X, ShieldCheck, Check, FileSignature, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";

type Props = {
  open: boolean;
  onClose: () => void;
  onSigned: () => void;
  context: {
    accion: string;
    codigo: string;
    tipo: "matricula" | "finalizacion";
  };
};

/**
 * Modal que simula firma digital eIDAS (§6.8 del spec).
 * En producción usa Signaturit o Validated ID vía API REST. Aquí generamos
 * un hash "mock" y un timestamp para ilustrar qué queda en el expediente.
 */
export function EidasSignatureModal({ open, onClose, onSigned, context }: Props) {
  const [step, setStep] = React.useState<"intro" | "signing" | "done">("intro");
  const [hash, setHash] = React.useState("");

  React.useEffect(() => {
    if (!open) {
      setStep("intro");
      setHash("");
      return;
    }
    // Generar "hash" mock determinista pero visualmente creíble
    const seed = `${context.accion}-${context.codigo}-${Date.now()}`;
    let h = 0;
    for (let i = 0; i < seed.length; i++) {
      h = (h << 5) - h + seed.charCodeAt(i);
      h |= 0;
    }
    const mock = Math.abs(h).toString(16).padStart(8, "0") + "a7c3e9f01d2b8f4e3";
    setHash(mock.substring(0, 24));
  }, [open, context]);

  if (!open) return null;

  function sign() {
    setStep("signing");
    setTimeout(() => setStep("done"), 1400);
    setTimeout(() => {
      onSigned();
      onClose();
    }, 2800);
  }

  const tipoLabel = context.tipo === "matricula" ? "Matrícula en acción" : "Finalización + evaluación";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-violet-100">
              <FileSignature className="text-brand-violet-800" size={16} />
            </div>
            <div>
              <div className="text-sm font-bold">Firma digital eIDAS</div>
              <div className="text-[0.7rem] text-muted-foreground uppercase tracking-wide font-semibold">
                Proveedor · Signaturit
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {step === "intro" && (
            <>
              <div className="rounded-xl bg-brand-violet-50 border border-brand-violet-100 px-4 py-3 text-sm">
                <strong>{tipoLabel}</strong>
                <br />
                <span className="text-muted-foreground">{context.accion}</span>
              </div>

              <div className="space-y-2 text-sm">
                <p>
                  Tu firma digital tendrá <strong>valor probatorio</strong> según el reglamento
                  eIDAS 910/2014 de la UE.
                </p>
                <ul className="space-y-1.5 mt-3">
                  <li className="flex gap-2">
                    <Check className="text-brand-green-700 shrink-0 mt-0.5" size={14} />
                    <span>Sello de tiempo cualificado incluido.</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="text-brand-green-700 shrink-0 mt-0.5" size={14} />
                    <span>Hash SHA-256 del documento firmado.</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="text-brand-green-700 shrink-0 mt-0.5" size={14} />
                    <span>Queda vinculada a tu expediente FUNDAE.</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <Button variant="ghost" onClick={onClose}>Cancelar</Button>
                <Button variant="primary" onClick={sign}>
                  <ShieldCheck size={15} /> Firmar ahora
                </Button>
              </div>
            </>
          )}

          {step === "signing" && (
            <div className="py-10 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-violet-100">
                <FileSignature className="text-brand-violet-800 animate-pulse" size={24} />
              </div>
              <div>
                <p className="font-semibold">Firmando con Signaturit…</p>
                <p className="text-sm text-muted-foreground">Generando hash y sello de tiempo eIDAS.</p>
              </div>
            </div>
          )}

          {step === "done" && (
            <div className="py-6 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-green-100">
                <Check className="text-brand-green-700" size={28} />
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">Firmada correctamente</p>
                <p className="text-sm text-muted-foreground">
                  Se ha añadido al expediente FUNDAE de esta acción.
                </p>
              </div>

              <div className="space-y-2 rounded-xl bg-muted/60 p-4 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-muted-foreground font-sans">Hash SHA-256</span>
                  <span className="text-foreground tabular-nums">{hash}…</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground font-sans">Timestamp eIDAS</span>
                  <span className="text-foreground tabular-nums">
                    {new Date().toISOString().replace("T", " ").substring(0, 19)}Z
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground font-sans">Tipo</span>
                  <Chip tone="violet">{tipoLabel}</Chip>
                </div>
              </div>

              <div className="text-center flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Clock size={11} /> Cerrando en un momento…
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

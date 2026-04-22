"use client";

import * as React from "react";
import { Play, Pause, AlertTriangle, Eye } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  title: string;
  durationMin: number;
  codigo: string;
};

/**
 * UI mock del player de contenido (§6.7 del spec).
 * Lo crítico que comunica visualmente:
 * - Tracking de segundos EFECTIVOS vistos (no cuenta seek adelante).
 * - Eventos auditables: play / pause / seek / complete (visibles).
 * - Es el mismo sistema de logs que FUNDAE pide.
 */
export function VideoPlayerShell({ title, durationMin, codigo }: Props) {
  const totalSec = durationMin * 60;
  const [playing, setPlaying] = React.useState(false);
  const [watched, setWatched] = React.useState(0); // segundos efectivos
  const [position, setPosition] = React.useState(0);
  const [showSeekWarn, setShowSeekWarn] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPosition((p) => {
        const next = Math.min(totalSec, p + 3);
        return next;
      });
      setWatched((w) => Math.min(totalSec, w + 3));
    }, 300); // velocidad "demo": 3 s por cada 300 ms
    return () => clearInterval(id);
  }, [playing, totalSec]);

  const pct = position / totalSec;
  const effectivePct = watched / totalSec;

  function toggle() {
    setPlaying((v) => !v);
  }

  function seekForward() {
    // Simulamos que la persona intenta saltar hacia delante.
    // El player anti-seek no suma tiempo efectivo — sólo mueve posición visual.
    setPosition((p) => Math.min(totalSec - 1, p + 60));
    setShowSeekWarn(true);
    setTimeout(() => setShowSeekWarn(false), 3500);
  }

  function fmt(sec: number) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-neutral-950 text-white">
      {/* "Viewer" mock */}
      <div
        className="relative aspect-video w-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.1) 70%), var(--gradient-hero-v)",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={toggle}
            aria-label={playing ? "Pausar" : "Reproducir"}
            className={cn(
              "flex h-20 w-20 items-center justify-center rounded-full",
              "bg-white/90 text-neutral-900 backdrop-blur transition-transform hover:scale-105 active:scale-95 shadow-2xl",
            )}
          >
            {playing ? <Pause size={30} /> : <Play size={32} className="ml-1.5" />}
          </button>
        </div>
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="rounded-full bg-black/50 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide">
            Demo · {codigo}
          </span>
        </div>
        {showSeekWarn && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-brand-yellow-500 text-brand-yellow-900 px-3 py-1.5 text-xs font-semibold shadow-lg">
            <AlertTriangle size={13} />
            Has saltado 1 min: ese tiempo no cuenta como efectivo.
          </div>
        )}
      </div>

      {/* Barra de progreso + tracking */}
      <div className="bg-neutral-900 p-4 space-y-3">
        <div className="space-y-1.5">
          <div className="relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            {/* Tiempo efectivo (verde) */}
            <div
              className="absolute left-0 top-0 h-full bg-brand-green-400/80"
              style={{ width: `${effectivePct * 100}%` }}
            />
            {/* Cabezal (blanco) */}
            <div
              className="absolute top-0 h-full w-0.5 bg-white"
              style={{ left: `${pct * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span>{fmt(position)} / {fmt(totalSec)}</span>
            <button
              onClick={seekForward}
              className="text-white/60 hover:text-white transition-colors"
            >
              → saltar 1 min
            </button>
          </div>
        </div>

        {/* Métricas de tracking — lo que evidencia ante auditoría FUNDAE */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-lg bg-white/5 p-2.5">
            <div className="flex items-center gap-1 text-white/60 text-[0.65rem] uppercase tracking-wide font-bold">
              <Eye size={11} /> Efectivo
            </div>
            <div className="mt-0.5 font-bold text-brand-green-300 tabular-nums">
              {fmt(watched)}
            </div>
          </div>
          <div className="rounded-lg bg-white/5 p-2.5">
            <div className="text-white/60 text-[0.65rem] uppercase tracking-wide font-bold">
              Estado
            </div>
            <div className="mt-0.5 font-bold">
              {playing ? "Reproduciendo" : "Pausado"}
            </div>
          </div>
          <div className="rounded-lg bg-white/5 p-2.5">
            <div className="text-white/60 text-[0.65rem] uppercase tracking-wide font-bold">
              Progreso efectivo
            </div>
            <div className="mt-0.5 font-bold tabular-nums">
              {Math.round(effectivePct * 100)}%
            </div>
          </div>
        </div>

        <p className="text-[0.65rem] text-white/50 leading-relaxed">
          <strong className="text-white/70">Tracking anti-seek:</strong> si saltas adelante,
          esos segundos no cuentan como tiempo efectivo visto. FUNDAE exige evidencia real
          de consumo para bonificar.
        </p>
      </div>
    </div>
  );
}

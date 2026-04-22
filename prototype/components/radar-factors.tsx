"use client";

import * as React from "react";
import type { FactorScore } from "@/lib/mock/types";

type Props = {
  factors: FactorScore[];
  size?: number;
  className?: string;
};

/**
 * Radar SVG hecho a mano para los 6 factores psicosociales.
 * Sin librerías externas. Todos los colores vienen del design system
 * via CSS variables (hsl(var(--*))) que se aplican a través de fill/stroke.
 */
export function RadarFactors({ factors, size = 320, className }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const rMax = size * 0.38;
  const n = factors.length;

  // Punto para factor i con valor v (0–100). v=0 en el centro, v=100 en el borde.
  function point(i: number, v: number) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const r = (v / 100) * rMax;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      angle,
    };
  }

  // Anillos de referencia (25, 50, 75, 100)
  const rings = [25, 50, 75, 100];

  // Polígono de valores
  const polyPoints = factors
    .map((f, i) => {
      const p = point(i, f.value);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  // Labels en el exterior
  const labels = factors.map((f, i) => {
    const p = point(i, 115); // fuera del radar
    return { x: p.x, y: p.y, label: f.shortLabel, value: f.value };
  });

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label="Radar de factores psicosociales"
    >
      {/* Anillos */}
      {rings.map((ring) => (
        <circle
          key={ring}
          cx={cx}
          cy={cy}
          r={(ring / 100) * rMax}
          fill="none"
          stroke="hsl(var(--border))"
          strokeDasharray={ring === 100 ? "0" : "3 3"}
        />
      ))}

      {/* Ejes */}
      {factors.map((f, i) => {
        const p = point(i, 100);
        return (
          <line
            key={f.id}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="hsl(var(--border))"
          />
        );
      })}

      {/* Polígono del empleado */}
      <polygon
        points={polyPoints}
        fill="hsl(var(--brand-violet-500) / 0.25)"
        stroke="hsl(var(--brand-violet-700))"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {/* Puntos en vértices */}
      {factors.map((f, i) => {
        const p = point(i, f.value);
        return (
          <circle
            key={f.id}
            cx={p.x}
            cy={p.y}
            r={3.5}
            fill="hsl(var(--brand-violet-700))"
            stroke="white"
            strokeWidth={1.5}
          />
        );
      })}

      {/* Labels */}
      {labels.map((l, i) => (
        <text
          key={i}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="11"
          fontWeight="700"
          fill="hsl(var(--foreground))"
          fontFamily="var(--font-sans)"
        >
          {l.label}
        </text>
      ))}
    </svg>
  );
}

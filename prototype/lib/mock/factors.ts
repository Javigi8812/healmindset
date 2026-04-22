import type { FactorScore, FactorId } from "./types";

/**
 * Los 6 factores psicosociales del mapa (basados en CoPsoQ-istas21).
 * Los scores del empleado demo (Laura) dan un perfil realista:
 * carga mental alta, exigencias altas, control bajo, apoyo bueno.
 */
export const factorLabels: Record<FactorId, { label: string; short: string; descripcion: string }> = {
  carga_mental: {
    label: "Carga mental",
    short: "Carga",
    descripcion: "Volumen, intensidad y presión temporal del trabajo.",
  },
  control: {
    label: "Control sobre el trabajo",
    short: "Control",
    descripcion: "Autonomía, participación en decisiones, uso de habilidades.",
  },
  relaciones: {
    label: "Relaciones en el equipo",
    short: "Relaciones",
    descripcion: "Calidad de las relaciones con compañeros y clima social.",
  },
  exigencias: {
    label: "Exigencias emocionales",
    short: "Exigencias",
    descripcion: "Carga emocional, exposición a conflicto, exigencias de rol.",
  },
  apoyo: {
    label: "Apoyo social y liderazgo",
    short: "Apoyo",
    descripcion: "Apoyo del superior, feedback, claridad de rol.",
  },
  reconocimiento: {
    label: "Reconocimiento e inseguridad",
    short: "Reconoc.",
    descripcion: "Valoración del trabajo, estabilidad, desarrollo profesional.",
  },
};

/** Perfil individual del empleado demo (Laura Martín, CS Madrid). */
export const myFactors: FactorScore[] = [
  { id: "carga_mental",   label: factorLabels.carga_mental.label,   shortLabel: factorLabels.carga_mental.short,   value: 78, nivel: "alto",  descripcion: factorLabels.carga_mental.descripcion },
  { id: "exigencias",     label: factorLabels.exigencias.label,     shortLabel: factorLabels.exigencias.short,     value: 71, nivel: "alto",  descripcion: factorLabels.exigencias.descripcion },
  { id: "control",        label: factorLabels.control.label,        shortLabel: factorLabels.control.short,        value: 62, nivel: "medio", descripcion: factorLabels.control.descripcion },
  { id: "reconocimiento", label: factorLabels.reconocimiento.label, shortLabel: factorLabels.reconocimiento.short, value: 54, nivel: "medio", descripcion: factorLabels.reconocimiento.descripcion },
  { id: "relaciones",     label: factorLabels.relaciones.label,     shortLabel: factorLabels.relaciones.short,     value: 38, nivel: "bajo",  descripcion: factorLabels.relaciones.descripcion },
  { id: "apoyo",          label: factorLabels.apoyo.label,          shortLabel: factorLabels.apoyo.short,          value: 32, nivel: "bajo",  descripcion: factorLabels.apoyo.descripcion },
];

/**
 * Heatmap agregado por departamento para la vista PRL.
 * Valor 0–100 (100 = mayor riesgo). Grupos con <5 personas se ocultan por k-anonimity.
 */
export const factorByDepartment: Array<{
  departmentId: string;
  scores: Record<FactorId, number | null>; // null = oculto k-anonimity
}> = [
  { departmentId: "cs",    scores: { carga_mental: 74, control: 58, relaciones: 42, exigencias: 68, apoyo: 36, reconocimiento: 51 } },
  { departmentId: "sales", scores: { carga_mental: 71, control: 62, relaciones: 48, exigencias: 72, apoyo: 41, reconocimiento: 59 } },
  { departmentId: "ops",   scores: { carga_mental: 66, control: 54, relaciones: 39, exigencias: 58, apoyo: 44, reconocimiento: 47 } },
  { departmentId: "eng",   scores: { carga_mental: 61, control: 38, relaciones: 35, exigencias: 49, apoyo: 32, reconocimiento: 38 } },
  { departmentId: "mkt",   scores: { carga_mental: 58, control: 46, relaciones: 32, exigencias: 54, apoyo: 35, reconocimiento: 44 } },
  { departmentId: "hr",    scores: { carga_mental: 69, control: 52, relaciones: 28, exigencias: 74, apoyo: 29, reconocimiento: 42 } },
  { departmentId: "fin",   scores: { carga_mental: 55, control: 41, relaciones: 33, exigencias: 46, apoyo: 38, reconocimiento: 36 } },
  // legal (4 personas) oculto
  { departmentId: "legal", scores: { carga_mental: null, control: null, relaciones: null, exigencias: null, apoyo: null, reconocimiento: null } },
  { departmentId: "it",    scores: { carga_mental: 63, control: 43, relaciones: 37, exigencias: 52, apoyo: 39, reconocimiento: 41 } },
];

/** Colores de nivel de riesgo (clases Tailwind que usan tokens del DS). */
export function riskColor(value: number | null): string {
  if (value === null) return "bg-muted/60 text-muted-foreground";
  if (value >= 70) return "bg-brand-pink-200 text-brand-pink-900";
  if (value >= 55) return "bg-brand-pink-100 text-brand-pink-800";
  if (value >= 40) return "bg-brand-yellow-100 text-brand-yellow-900";
  return "bg-brand-green-100 text-brand-green-800";
}

export function riskLabel(value: number | null): string {
  if (value === null) return "—";
  if (value >= 70) return "Alto";
  if (value >= 55) return "Medio-alto";
  if (value >= 40) return "Medio";
  return "Bajo";
}

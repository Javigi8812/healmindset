import type { DashboardKPIs } from "./types";

export const kpis: DashboardKPIs = {
  invitados: 187,
  evaluacionesCompletadas: 128,
  activacion: 128 / 187,
  completionRate: 0.52,
  horasAcreditadas: 412,
  euroBonificableEstimado: 11900,
  euroBonificadoEfectivo: 0, // todavía no tramitado
};

/** Temas más consumidos (para dashboard RRHH). */
export const temasTop = [
  { accionSlug: "gestion-estres",        views: 248, completion: 0.72 },
  { accionSlug: "higiene-sueno",         views: 189, completion: 0.68 },
  { accionSlug: "regulacion-emocional",  views: 156, completion: 0.61 },
  { accionSlug: "comunicacion-asertiva", views: 134, completion: 0.54 },
  { accionSlug: "pausas-activas",        views: 118, completion: 0.79 },
];

/** Evolución semanal de activación y completions (últimas 6 semanas). */
export const evolucion = [
  { semana: "S-6", activacion: 0.18, completion: 0.12 },
  { semana: "S-5", activacion: 0.34, completion: 0.22 },
  { semana: "S-4", activacion: 0.47, completion: 0.31 },
  { semana: "S-3", activacion: 0.56, completion: 0.39 },
  { semana: "S-2", activacion: 0.62, completion: 0.45 },
  { semana: "S-1", activacion: 0.68, completion: 0.52 },
];

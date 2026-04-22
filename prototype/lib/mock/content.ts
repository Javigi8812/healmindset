import type { LearningAction, PlanWeek } from "./types";

/**
 * Catálogo de 8 píldoras formativas.
 * Cada una diseñada como acción FUNDAE desde el origen (§6.6 del spec):
 * tiene código, denominación, modalidad, horas, objetivos y está vinculada
 * a factores psicosociales que puede aliviar.
 */
export const catalog: LearningAction[] = [
  {
    slug: "gestion-estres",
    codigo: "NC-SM-01",
    denominacion: "Gestión del estrés laboral · fundamentos",
    modalidad: "Teleformación",
    horas: 4,
    duracionMin: 6,
    factores: ["carga_mental", "exigencias"],
    objetivos: [
      "Identificar signos de sobrecarga mental en el día a día.",
      "Aplicar 3 técnicas de autorregulación basadas en evidencia (CBT).",
      "Diseñar una rutina de micro-pausas sostenible.",
    ],
    bonificacion: "100%",
    resumen:
      "Introduce el modelo demanda–control–apoyo de Karasek y entrena respiración diafragmática + grounding. Basado en CBT y psicoeducación.",
  },
  {
    slug: "higiene-sueno",
    codigo: "NC-SL-02",
    denominacion: "Higiene del sueño para profesionales",
    modalidad: "Teleformación",
    horas: 3,
    duracionMin: 5,
    factores: ["carga_mental", "exigencias"],
    objetivos: [
      "Comprender los ciclos de sueño y su impacto en rendimiento.",
      "Establecer una rutina nocturna de 20 min probada.",
      "Reducir el uso de pantallas antes de dormir.",
    ],
    bonificacion: "100%",
    resumen:
      "Estrategias conductuales probadas de la terapia CBT-I adaptadas al trabajo por turnos y reuniones en horas extremas.",
  },
  {
    slug: "comunicacion-asertiva",
    codigo: "NC-CM-03",
    denominacion: "Comunicación asertiva en el trabajo",
    modalidad: "Teleformación",
    horas: 5,
    duracionMin: 7,
    factores: ["relaciones", "apoyo"],
    objetivos: [
      "Diferenciar conductas agresivas, pasivas y asertivas.",
      "Aplicar la técnica DESC en conversaciones difíciles.",
      "Dar y recibir feedback sin defensividad.",
    ],
    bonificacion: "100%",
    resumen:
      "Comunicación asertiva con ejercicios prácticos de role-play grabados por psicólogas colegiadas.",
  },
  {
    slug: "liderazgo-consciente",
    codigo: "NC-LD-04",
    denominacion: "Liderazgo consciente de equipos",
    modalidad: "Mixta",
    horas: 8,
    duracionMin: 6,
    factores: ["apoyo", "reconocimiento"],
    objetivos: [
      "Entender el impacto del líder en la carga psicosocial del equipo.",
      "Crear espacios de seguridad psicológica medibles.",
      "Conducir 1:1s de desarrollo, no solo de estado.",
    ],
    bonificacion: "100%*",
    nota: "Incluye workshop síncrono de 90 min con facilitador acreditado.",
    resumen:
      "Liderazgo que reduce riesgos psicosociales del equipo. Combina módulos asíncronos con una sesión en directo.",
  },
  {
    slug: "regulacion-emocional",
    codigo: "NC-RE-05",
    denominacion: "Regulación emocional en contextos laborales",
    modalidad: "Teleformación",
    horas: 4,
    duracionMin: 5,
    factores: ["exigencias", "carga_mental"],
    objetivos: [
      "Reconocer emociones intensas sin reprimirlas.",
      "Aplicar técnicas ACT (Aceptación y Compromiso).",
      "Recuperar foco tras incidentes emocionales.",
    ],
    bonificacion: "100%",
    resumen:
      "Basado en Terapia de Aceptación y Compromiso (ACT). Útil en atención al cliente, sanidad, educación.",
  },
  {
    slug: "pausas-activas",
    codigo: "NC-PA-06",
    denominacion: "Pausas activas y microdescansos",
    modalidad: "Teleformación",
    horas: 2,
    duracionMin: 4,
    factores: ["carga_mental"],
    objetivos: [
      "Incorporar 3 micro-pausas de 90s en la jornada.",
      "Realizar estiramientos específicos para trabajo sedentario.",
      "Medir el efecto en productividad y ánimo.",
    ],
    bonificacion: "100%",
    resumen:
      "Rutinas cortas validadas por medicina del trabajo para reducir fatiga mental y tensión muscular.",
  },
  {
    slug: "gestion-conflicto",
    codigo: "NC-GC-07",
    denominacion: "Gestión del conflicto interpersonal",
    modalidad: "Teleformación",
    horas: 5,
    duracionMin: 7,
    factores: ["relaciones", "exigencias"],
    objetivos: [
      "Distinguir tipos de conflicto (contenido, relación, valores).",
      "Aplicar mediación de bajo coste antes de escalar.",
      "Desactivar conversaciones emocionalmente cargadas.",
    ],
    bonificacion: "100%",
    resumen:
      "Metodología ajustada a contact centers, sanidad y equipos con alta interdependencia.",
  },
  {
    slug: "autocompasion",
    codigo: "NC-AC-08",
    denominacion: "Autocompasión y autocuidado",
    modalidad: "Teleformación",
    horas: 3,
    duracionMin: 5,
    factores: ["exigencias", "reconocimiento"],
    objetivos: [
      "Comprender el concepto de autocompasión (Kristin Neff).",
      "Practicar 3 ejercicios de mindfulness autocompasivo.",
      "Detectar y reducir el crítico interno improductivo.",
    ],
    bonificacion: "100%",
    resumen:
      "Protocolo MSC (Mindful Self-Compassion) adaptado a entornos laborales de alta exigencia.",
  },
];

export function getAction(slug: string): LearningAction | undefined {
  return catalog.find((a) => a.slug === slug);
}

/** Plan formativo generado para el empleado demo (Laura, carga y exigencias altas). */
export const myPlan: PlanWeek[] = [
  { semana: 1, actionSlug: "gestion-estres",        estado: "completada"  },
  { semana: 2, actionSlug: "pausas-activas",        estado: "en_progreso" },
  { semana: 3, actionSlug: "higiene-sueno",         estado: "pendiente"   },
  { semana: 4, actionSlug: "regulacion-emocional",  estado: "pendiente"   },
  { semana: 5, actionSlug: "comunicacion-asertiva", estado: "pendiente"   },
  { semana: 6, actionSlug: "autocompasion",         estado: "pendiente"   },
];

import type { QuestionItem } from "./types";

/** Escala Likert 5 puntos. */
const LIKERT = [
  { value: 0, label: "Nunca" },
  { value: 1, label: "Rara vez" },
  { value: 2, label: "A veces" },
  { value: 3, label: "A menudo" },
  { value: 4, label: "Siempre" },
] as const;

const FREQ_POS = [
  { value: 0, label: "Nunca" },
  { value: 1, label: "Pocas veces" },
  { value: 2, label: "A veces" },
  { value: 3, label: "Muchas veces" },
  { value: 4, label: "Siempre" },
] as const;

/**
 * 12 ítems representativos de CoPsoQ-istas21 reducido + FPSICO.
 * En producción (§6.4) serían 30–40 ítems adaptativos.
 * Los ítems de factores positivos ("apoyo", "control", "reconocimiento", "relaciones")
 * están invertidos — puntuación alta = mejor situación (pero el score final
 * se invierte en el resultado para que todos los ejes sumen "riesgo" al tope).
 */
export const questionnaire: QuestionItem[] = [
  { id: "q1",  factor: "carga_mental",  text: "¿Sientes que la cantidad de trabajo que tienes es excesiva?",
    options: LIKERT },
  { id: "q2",  factor: "carga_mental",  text: "¿Tienes que trabajar muy rápido para cumplir los plazos?",
    options: LIKERT },
  { id: "q3",  factor: "exigencias",    text: "¿Tu trabajo requiere esconder tus emociones?",
    options: LIKERT },
  { id: "q4",  factor: "exigencias",    text: "¿Te afecta emocionalmente tu trabajo?",
    options: LIKERT },
  { id: "q5",  factor: "control",       text: "¿Tienes margen para decidir cómo hacer tu trabajo?",
    options: FREQ_POS },
  { id: "q6",  factor: "control",       text: "¿Tu trabajo te permite aprender cosas nuevas?",
    options: FREQ_POS },
  { id: "q7",  factor: "apoyo",         text: "¿Recibes apoyo de tu responsable cuando lo necesitas?",
    options: FREQ_POS },
  { id: "q8",  factor: "apoyo",         text: "¿Tienes clara la información necesaria para hacer tu trabajo?",
    options: FREQ_POS },
  { id: "q9",  factor: "relaciones",    text: "¿Hay buen ambiente entre tú y tu equipo?",
    options: FREQ_POS },
  { id: "q10", factor: "relaciones",    text: "¿Te sientes parte de un grupo cohesionado?",
    options: FREQ_POS },
  { id: "q11", factor: "reconocimiento",text: "¿Te sientes valorado/a por el trabajo que haces?",
    options: FREQ_POS },
  { id: "q12", factor: "reconocimiento",text: "¿Ves oportunidades claras de desarrollo en tu empresa?",
    options: FREQ_POS },
];

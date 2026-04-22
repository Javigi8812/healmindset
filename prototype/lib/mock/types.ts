/**
 * Tipos compartidos del modelo de datos del prototipo.
 * Alineados con §4 del spec (entidades núcleo: Tenant, Employee, LearningAction,
 * Campaign, Evaluation, Enrollment, Signature, ReportPRL, FUNDAEExpediente).
 *
 * En la v1 real, estos tipos se reemplazarán por el schema Prisma generado
 * desde PostgreSQL multi-tenant.
 */

export type Tenant = {
  id: string;
  razonSocial: string;
  cif: string;
  empleadosTotal: number;
  plan: "S" | "M" | "L" | "XL";
  gestoria: string;
  dpoEmail: string;
  estado: "activo" | "piloto" | "onboarding";
};

export type Department = {
  id: string;
  nombre: string;
  centro: string;
  empleados: number;
};

export type Employee = {
  id: string;
  nombre: string;
  email: string;
  departmentId: string;
  categoria: string;
  invitado: boolean;
  evaluado: boolean;
  inscrito: boolean;
};

/** Los 6 ejes del mapa de factores psicosociales (CoPsoQ-istas21 reducido). */
export type FactorId =
  | "carga_mental"
  | "control"
  | "relaciones"
  | "exigencias"
  | "apoyo"
  | "reconocimiento";

export type FactorScore = {
  id: FactorId;
  label: string;
  shortLabel: string;
  value: number; // 0–100 (100 = mayor riesgo)
  nivel: "bajo" | "medio" | "alto";
  descripcion: string;
};

export type QuestionItem = {
  id: string;
  factor: FactorId;
  text: string;
  /** Likert de 5 puntos */
  options: ReadonlyArray<{ value: number; label: string }>;
};

export type LearningAction = {
  slug: string;
  codigo: string;
  denominacion: string;
  modalidad: "Teleformación" | "Aula virtual" | "Mixta";
  horas: number;
  duracionMin: number;
  factores: FactorId[];
  objetivos: string[];
  bonificacion: "100%" | "100%*" | "-";
  nota?: string;
  resumen: string;
};

export type PlanWeek = {
  semana: number;
  actionSlug: string;
  estado: "pendiente" | "en_progreso" | "completada";
};

export type DashboardKPIs = {
  invitados: number;
  evaluacionesCompletadas: number;
  activacion: number; // 0–1
  completionRate: number; // 0–1
  horasAcreditadas: number;
  euroBonificableEstimado: number;
  euroBonificadoEfectivo: number;
};

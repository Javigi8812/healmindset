import type { Tenant, Department } from "./types";

export const tenant: Tenant = {
  id: "acme-corp",
  razonSocial: "Acme Corp España S.L.",
  cif: "B12345678",
  empleadosTotal: 218,
  plan: "M",
  gestoria: "Formalia Gestoría FUNDAE",
  dpoEmail: "dpo@acmecorp.es",
  estado: "piloto",
};

export const departments: Department[] = [
  { id: "cs",     nombre: "Customer Success", centro: "Madrid",   empleados: 38 },
  { id: "sales",  nombre: "Ventas",           centro: "Madrid",   empleados: 29 },
  { id: "ops",    nombre: "Operaciones",      centro: "Barcelona",empleados: 52 },
  { id: "eng",    nombre: "Ingeniería",       centro: "Remoto",   empleados: 41 },
  { id: "mkt",    nombre: "Marketing",        centro: "Madrid",   empleados: 14 },
  { id: "hr",     nombre: "RRHH",             centro: "Madrid",   empleados: 8 },
  { id: "fin",    nombre: "Finanzas",         centro: "Barcelona",empleados: 11 },
  { id: "legal",  nombre: "Legal",            centro: "Madrid",   empleados: 4 }, // <5 → k-anonimity hides
  { id: "it",     nombre: "IT interno",       centro: "Barcelona",empleados: 21 },
];

/** Empresa demo para mostrar en propuestas comerciales, gestoría, etc. */
export const clientesGestoriaDemo = [
  { id: "acme",       nombre: "Acme Corp",          empleados: 218, plan: "M",  estadoExpediente: "En plazo" },
  { id: "byteworks",  nombre: "Byteworks Tech",     empleados: 95,  plan: "S",  estadoExpediente: "Cierre próximo" },
  { id: "sanivida",   nombre: "Sanividia Clínicas", empleados: 480, plan: "L",  estadoExpediente: "Tramitado" },
  { id: "retailco",   nombre: "RetailCo Ibérica",   empleados: 1240,plan: "XL", estadoExpediente: "En plazo" },
  { id: "edumas",     nombre: "Eduma Educación",    empleados: 312, plan: "M",  estadoExpediente: "En plazo" },
];

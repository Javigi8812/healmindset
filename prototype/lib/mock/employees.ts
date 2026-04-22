import type { Employee } from "./types";

/** 30 empleados sintéticos repartidos por departamento. */
export const employees: Employee[] = [
  { id: "e1",  nombre: "Laura Martín",      email: "laura.martin@acmecorp.es",      departmentId: "cs",    categoria: "CS Manager",       invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e2",  nombre: "Diego Fernández",   email: "diego.fernandez@acmecorp.es",   departmentId: "cs",    categoria: "CS Specialist",    invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e3",  nombre: "María López",       email: "maria.lopez@acmecorp.es",       departmentId: "cs",    categoria: "CS Lead",          invitado: true,  evaluado: true,  inscrito: false },
  { id: "e4",  nombre: "Pablo Ruiz",        email: "pablo.ruiz@acmecorp.es",        departmentId: "cs",    categoria: "CS Specialist",    invitado: true,  evaluado: false, inscrito: false },
  { id: "e5",  nombre: "Sofía Gómez",       email: "sofia.gomez@acmecorp.es",       departmentId: "cs",    categoria: "CS Specialist",    invitado: true,  evaluado: true,  inscrito: true  },

  { id: "e6",  nombre: "Javier Torres",     email: "javier.torres@acmecorp.es",     departmentId: "sales", categoria: "Account Executive",invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e7",  nombre: "Elena Moreno",      email: "elena.moreno@acmecorp.es",      departmentId: "sales", categoria: "SDR",              invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e8",  nombre: "Marcos Gil",        email: "marcos.gil@acmecorp.es",        departmentId: "sales", categoria: "Sales Manager",    invitado: true,  evaluado: false, inscrito: false },
  { id: "e9",  nombre: "Lucía Vázquez",     email: "lucia.vazquez@acmecorp.es",     departmentId: "sales", categoria: "AE Senior",        invitado: true,  evaluado: true,  inscrito: true  },

  { id: "e10", nombre: "Raúl Navarro",      email: "raul.navarro@acmecorp.es",      departmentId: "ops",   categoria: "Ops Specialist",   invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e11", nombre: "Clara Iglesias",    email: "clara.iglesias@acmecorp.es",    departmentId: "ops",   categoria: "Ops Lead",         invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e12", nombre: "Sergio Márquez",    email: "sergio.marquez@acmecorp.es",    departmentId: "ops",   categoria: "Supply Chain",     invitado: true,  evaluado: true,  inscrito: false },
  { id: "e13", nombre: "Alba Soler",        email: "alba.soler@acmecorp.es",        departmentId: "ops",   categoria: "Ops Specialist",   invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e14", nombre: "David Rubio",       email: "david.rubio@acmecorp.es",       departmentId: "ops",   categoria: "Team Lead",        invitado: true,  evaluado: false, inscrito: false },

  { id: "e15", nombre: "Nuria Cano",        email: "nuria.cano@acmecorp.es",        departmentId: "eng",   categoria: "Senior Engineer",  invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e16", nombre: "Héctor Blanco",     email: "hector.blanco@acmecorp.es",     departmentId: "eng",   categoria: "Tech Lead",        invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e17", nombre: "Paula Ortega",      email: "paula.ortega@acmecorp.es",      departmentId: "eng",   categoria: "Frontend Engineer",invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e18", nombre: "Iván Del Río",      email: "ivan.delrio@acmecorp.es",       departmentId: "eng",   categoria: "Backend Engineer", invitado: true,  evaluado: false, inscrito: false },

  { id: "e19", nombre: "Marta Aguilar",     email: "marta.aguilar@acmecorp.es",     departmentId: "mkt",   categoria: "Marketing Lead",   invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e20", nombre: "Ricardo Castro",    email: "ricardo.castro@acmecorp.es",    departmentId: "mkt",   categoria: "Content Manager",  invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e21", nombre: "Sara Méndez",       email: "sara.mendez@acmecorp.es",       departmentId: "mkt",   categoria: "Growth Analyst",   invitado: true,  evaluado: false, inscrito: false },

  { id: "e22", nombre: "Ana García",        email: "ana.garcia@acmecorp.es",        departmentId: "hr",    categoria: "HR Director",      invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e23", nombre: "Luis Prieto",       email: "luis.prieto@acmecorp.es",       departmentId: "hr",    categoria: "HRBP",             invitado: true,  evaluado: true,  inscrito: true  },

  { id: "e24", nombre: "Beatriz Hernández", email: "beatriz.hernandez@acmecorp.es", departmentId: "fin",   categoria: "Controller",       invitado: true,  evaluado: true,  inscrito: false },
  { id: "e25", nombre: "Tomás Molina",      email: "tomas.molina@acmecorp.es",      departmentId: "fin",   categoria: "CFO",              invitado: true,  evaluado: true,  inscrito: true  },

  { id: "e26", nombre: "Valeria Ortiz",     email: "valeria.ortiz@acmecorp.es",     departmentId: "it",    categoria: "IT Support",       invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e27", nombre: "Adrián Vega",       email: "adrian.vega@acmecorp.es",       departmentId: "it",    categoria: "SysAdmin",         invitado: true,  evaluado: false, inscrito: false },

  { id: "e28", nombre: "Irene Pascual",     email: "irene.pascual@acmecorp.es",     departmentId: "legal", categoria: "Legal Counsel",    invitado: true,  evaluado: true,  inscrito: true  },
  { id: "e29", nombre: "Jorge Serrano",     email: "jorge.serrano@acmecorp.es",     departmentId: "legal", categoria: "DPO",              invitado: true,  evaluado: true,  inscrito: false },

  { id: "e30", nombre: "Cristina Peña",     email: "cristina.pena@acmecorp.es",     departmentId: "ops",   categoria: "Logistics",        invitado: true,  evaluado: true,  inscrito: true  },
];

export const currentEmployee = employees[0]; // Laura Martín

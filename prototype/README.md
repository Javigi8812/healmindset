# NewCo · Prototipo MVP

Prototipo navegable de las 14 superficies del spec MVP. Next.js 14 App Router + TypeScript + Tailwind, consumiendo directamente el [design system Healmind](../design-system/) vía Tailwind preset. Sin backend real: datos mockeados en `lib/mock/`.

## Qué contiene

- **13 pantallas** que cubren los 14 módulos funcionales del [spec MVP](../../IA/Spec_MVP_NewCo_v1.docx):
  - **Empleado (5)**: invitación, evaluación, resultado, plan, píldora + firma eIDAS
  - **RRHH Admin (3)**: dashboard, plantilla, campañas
  - **PRL (2)**: mapa de riesgo, informe PRL auditable
  - **Gestoría (1)**: multi-cliente · ZIP + XML SEPE
  - **Admin NewCo (2)**: propuesta comercial, expediente FUNDAE
- **RoleSwitcher** en topbar para cambiar entre superficies sin auth real.
- **Landing `/`** con selector navegable de las 13 pantallas agrupadas por rol.

## Stack

- Next.js 14.2 · App Router · TypeScript strict · React 18
- Tailwind 3.4 con preset del DS — tokens HSL, Baloo 2, componentes base
- lucide-react para iconos · clsx + tailwind-merge para composición de clases
- Sin backend, sin Prisma, sin Clerk, sin charts libs. `useState` basta.

## Desarrollo local

```bash
cd prototype
npm install
npm run dev
# → http://localhost:4713
```

Requiere Node 18.17+. No hay variables de entorno necesarias.

## Integración con el design system

El prototipo importa directamente `../design-system/index.css` y el preset de Tailwind en `../design-system/tailwind.preset.cjs`. Cualquier cambio en tokens del DS se propaga al prototipo sin tocar nada más. Las fuentes Baloo 2 se resuelven vía `@font-face` del propio DS (paths relativos).

## Deploy · Vercel

Este folder se despliega como **proyecto Vercel independiente** con root directory `prototype/`:

1. Importa el repo `github.com/Javigi8812/healmindset` en Vercel (segundo proyecto).
2. En la configuración del proyecto, establece **Root Directory = `prototype`**.
3. Framework Preset: **Next.js** (autodetectado).
4. Build Command y Install Command: por defecto. No hay env vars.
5. Deploy. URL esperada: `newco-prototype.vercel.app` (o similar).

Auto-deploy en cada push a `main`.

## Qué NO hay (explícito)

- Sin backend ni API — los datos se reinician al refrescar.
- Sin auth real, multi-tenancy real, persistencia.
- El tenant es fijo (Acme Corp), el empleado demo es fijo (Laura Martín).
- El "player" no reproduce vídeo real; el tracking anti-seek es ilustrativo.
- La "firma eIDAS" genera hashes mock deterministas. Signaturit real a v1.
- El "XML SEPE" y los ZIP documentales son conceptuales — botones que ilustran el flujo.
- Sin tests, sin Storybook, sin i18n (solo español).

## Qué queda preparado para v1 real

- **Tipos TypeScript** del modelo de datos §4 del spec en `lib/mock/types.ts` que luego se reemplazan por Prisma schema.
- **Estructura de rutas** alineada con los módulos del spec (§6.1–6.14 → `app/(app)/*`).
- **Componentes reutilizables** (radar factores, heatmap PRL, player shell, tabla expediente FUNDAE) que en v1 consumen API real contra NestJS + PostgreSQL.
- **Mock data** realista que puede servir como fixture de tests en v1.
- **Design system** probado en componentes React de verdad — el preset Tailwind está validado en un producto real.

## Estructura del código

```
prototype/
├── app/
│   ├── layout.tsx                   · Root layout + globals
│   ├── globals.css                  · Import DS + Tailwind
│   ├── page.tsx                     · Landing del prototipo
│   └── (app)/                       · Grupo con AppShell compartido
│       ├── layout.tsx
│       ├── empleado/
│       │   ├── invitacion/
│       │   ├── evaluacion/
│       │   ├── resultado/
│       │   ├── plan/
│       │   └── pildora/[slug]/
│       ├── rrhh/
│       │   ├── dashboard/
│       │   ├── plantilla/
│       │   └── campanas/
│       ├── prl/
│       │   ├── mapa/
│       │   └── informe/
│       ├── gestoria/
│       └── admin/
│           ├── propuesta/
│           └── expediente/[id]/
├── components/
│   ├── app-shell.tsx                · Sidebar + topbar
│   ├── role-switcher.tsx            · Widget demo multi-rol
│   ├── page-header.tsx              · Header consistente por pantalla
│   ├── radar-factors.tsx            · SVG handmade del radar
│   ├── video-player-shell.tsx       · UI mock del player anti-seek
│   ├── eidas-signature.tsx          · Modal firma eIDAS mock
│   └── ui/                          · Primitivos base: Button, Card, Chip, StatCard, Quote
├── lib/
│   ├── cn.ts                        · clsx + twMerge helper
│   └── mock/
│       ├── types.ts                 · Tipos del modelo de datos
│       ├── tenant.ts                · Acme Corp + departamentos + gestorías
│       ├── employees.ts             · 30 empleados sintéticos
│       ├── questionnaire.ts         · 12 ítems CoPsoQ-istas21 reducido
│       ├── factors.ts               · 6 factores + scores + heatmap dpto
│       ├── content.ts               · 8 píldoras FUNDAE + plan personal
│       └── dashboard-kpis.ts        · KPIs demo RRHH
├── public/
│   ├── logo-newco.svg
│   └── fonts/                       · reservado (las fuentes vienen del DS)
├── tailwind.config.ts               · preset del DS
├── next.config.mjs                  · externalDir para symlink al DS
├── tsconfig.json
├── postcss.config.js
└── package.json
```

## Script del hub raíz

Volver al landing principal del repo (hub con memo + deck + DS preview): click en `← Hub` de la topbar, o navega manualmente a la URL principal del sitio estático.

Contacto: javier@performanze.io · v1 · Abril 2026 · Confidencial.

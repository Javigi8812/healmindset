# NewCo — Deck de memo de producto (v2)

Deck reveal.js (24 slides) que presenta el **Memo de Producto NewCo v2** usando el
[Healmind Design System](../design-system/).

## Cómo abrirlo

El deck necesita un servidor estático (no funciona con `file://` por el import de fuentes woff2 del design system):

```bash
# Desde la raíz del repo
python3 -m http.server 4712
# → http://localhost:4712/presentation/
```

También sirve cualquier servidor estático equivalente (`npx serve`, `live-server`, etc.).

## Navegación

- **Flechas** (← →) / espacio: avanzar / retroceder.
- **ESC**: vista general.
- **F**: pantalla completa.
- **S**: notas del ponente.
- **Menú** bottom-left del deck para saltar a una sección concreta.

## Exportar a PDF

1. Abre `http://localhost:4712/presentation/?print-pdf`.
2. `Cmd + P` → *Save as PDF* → orientación **Landscape** → márgenes **None** → **Background graphics ON**.
3. Una diapositiva por página.

## Estructura (24 slides)

| # | Slide | Sección del memo |
|---|-------|-------------------|
| 1 | Portada | — |
| 2 | Stats hero (4 cifras) | Ficha técnica |
| 3 | Resumen ejecutivo (2×2) | §1 |
| 4 | Problema (3 vectores) | §2.1–2.3 |
| 5 | El hueco (matriz 4 cols) | §2.4 |
| 6 | Tesis · 4 principios | §3 |
| 7 | Por qué ahora (5 vientos) | §4 |
| 8 | Las 5 capacidades (tabla) | §5.1 |
| 9 | Metodología + stack | §5.2–5.3 |
| 10 | Experiencias (empleado + comprador) | §5.4–5.5 |
| 11 | Mensaje fiscal honesto | §6.1 |
| 12 | Cálculo FUNDAE 200 emp · Pack M | §6.1 |
| 13 | Blindaje regulatorio (3 cards) | §6.2–6.4 |
| 14 | Plan B (3 palancas) | §6.5 |
| 15 | Gancho comercial + tabla scripts | §7.1–7.2 |
| 16 | Narrativa por perfil | §7.3 |
| 17 | Pricing (tabla packs) | §8.1 |
| 18 | Unit economics | §8.2 |
| 19 | TAM / SAM / SOM | §9 |
| 20 | GTM · 3 fases | §10 |
| 21 | Canales (tabla) | §11 |
| 22 | Competencia + moat | §12–13 |
| 23 | Equipo + riesgos + visión | §14–16 |
| 24 | Cierre + 5 decisiones | §17 |

## Archivos

```
presentation/
├── index.html       Deck principal (reveal.js vía CDN)
├── theme.css        Overrides de reveal con tokens del Healmind DS
├── slides.css       Layouts de slide (cards, tablas, timeline, rings…)
├── assets/
│   └── logo-newco.svg
└── README.md        Este archivo
```

## Design system

El deck importa el DS directamente desde `../design-system/index.css` — cualquier
cambio en tokens (colores, tipografía, espaciado) se propaga al deck sin tocar nada más.

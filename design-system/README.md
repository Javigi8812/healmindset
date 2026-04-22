# Healmind Design System

Design system extraído de [healmind.care](https://healmind.care/es) (build de producción, abril 2026).
Todos los tokens se almacenan como **CSS custom properties** en formato HSL separado, listos para
`hsl(var(--token))` y para alpha-channel en Tailwind.

## Estructura

```
design-system/
├── index.css              Entry point (importa todos los tokens)
├── tokens/
│   ├── colors.css         Paletas + tokens semánticos (light/dark)
│   ├── typography.css     Fuente Baloo 2 + escala tipográfica
│   ├── spacing.css        Spacing, radius, shadows, gradientes, motion
│   └── components.css     Clases utilitarias (btn, chip, card, input, hero…)
├── tailwind.preset.cjs    Preset de Tailwind con los tokens mapeados
├── tokens.json            Mismos tokens en JSON (útil para Figma / scripts)
├── fonts/
│   ├── baloo2-latin.woff2
│   └── baloo2-latin-ext.woff2
└── preview.html           Página de previsualización visual
```

## Uso rápido

### En HTML / CSS plano

```html
<link rel="stylesheet" href="./design-system/index.css" />
```

```css
.mi-boton {
  background: hsl(var(--brand-green-200));
  color:      hsl(var(--brand-green-900));
  border-radius: var(--radius-full);
  font-family: var(--font-sans);
}
```

### Con Tailwind

```js
// tailwind.config.js
module.exports = {
  presets: [require("./design-system/tailwind.preset.cjs")],
  content: ["./src/**/*.{ts,tsx,html}"],
};
```

```jsx
<button className="bg-primary text-primary-foreground rounded-full px-5 py-3 font-semibold">
  Empieza gratis
</button>
```

### Preview visual

Abre `design-system/preview.html` en el navegador para ver todos los tokens,
escalas, componentes base y gradientes aplicados.

## Tokens clave

| Categoría | Token                    | Valor (HSL) |
|-----------|--------------------------|-------------|
| Primario  | `--primary`              | `158 26% 49%` (verde marca) |
| Secundario| `--secondary`            | `260 35% 69%` (violeta) |
| Accent    | `--accent`               | `260 47% 94%` (violeta 50) |
| Radius    | `--radius`               | `0.75rem` |
| Fuente    | `--font-sans`            | `"Baloo 2", Arial, Helvetica, sans-serif` |

### Paletas de marca

Cada paleta tiene 10 pasos (50–900): `brand-green`, `brand-violet`, `brand-pink`, `brand-yellow`.

### Gradientes

- `--gradient-hero` — amarillo → violeta → verde (fondo hero)
- `--gradient-text` — verde → violeta (palabras destacadas)
- `--gradient-logo` — amarillo → rosa → violeta (logomark)

## Tema oscuro

Activa añadiendo la clase `.dark` o el atributo `data-theme="dark"` en `<html>` o `<body>`.

```html
<html class="dark">
```

## Fuente

Baloo 2 (Google Fonts), variable **400–800**, servida localmente desde `./fonts/`.
Cubre Latin + Latin Extended.

## Origen y licencia

- Los tokens (valores de color, radius, etc.) fueron extraídos del CSS compilado de
  `https://healmind.care/es` únicamente para su reutilización en el propio producto
  “Healmind / Healmindset”.
- **Baloo 2**: SIL Open Font License 1.1 — ver <https://fonts.google.com/specimen/Baloo+2>.

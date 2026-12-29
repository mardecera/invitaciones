---
name: invitaciones-standards
description: >-
  Aplica la arquitectura de componentes, estructura de archivos, tests de
  integración y reglas de ubicación del proyecto invitaciones (Next.js). Usar
  al agregar, corregir, refactorizar o revisar componentes, UI, funcionalidades
  de dominio, libs, types, utils, rutas o tests. Triggers: cambio, corrección,
  nuevo desarrollo, componente, invitación, quinces, test, refactor, tailwind,
  clases css, lint css, estilos.
---

# Estándares de desarrollo — Invitaciones

Aplica este skill en **todo cambio, corrección o desarrollo nuevo** en este repositorio.

## Árbol de decisión: dónde va el código

```
¿Es un componente React?
├─ Sí → ¿Es reutilizable y genérico (sin lógica de negocio)?
│   ├─ Sí → src/components/ui/<Componente>/
│   └─ No → ¿Se usa en más de un dominio o es transversal?
│       ├─ Sí → src/components/global/<Componente>/
│       └─ No → ¿Pertenece a una invitación concreta?
│           ├─ Sí → src/components/quinces/<slug-invitacion>/<Componente>/
│           └─ No → src/components/<dominio>/components/<Componente>/
├─ No → ¿Es tipo compartido?
│   └─ src/types/<dominio>.types.ts
├─ No → ¿Es función de negocio reutilizable?
│   └─ src/utils/<dominio>.utils.ts
├─ No → ¿Es constante/copy de un dominio?
│   └─ src/constants/<dominio>.constants.ts
└─ No → ¿Es utilidad técnica transversal (clases, helpers de infra)?
    └─ src/libs/<nombre>.ts
```

### Definiciones

| Categoría      | Criterio                                            | Ejemplo                                        |
| -------------- | --------------------------------------------------- | ---------------------------------------------- |
| **ui**         | Pieza visual genérica, sin reglas de negocio        | `Button`, `Input`, `Badge`                     |
| **global**     | Compuesto o con lógica, reutilizable entre dominios | `Modal`, `PageHeader`, `Countdown`             |
| **dominio**    | Compartido entre invitaciones del mismo tipo        | helpers/utils de quinces                       |
| **invitación** | Solo aplica a una invitación concreta               | `InvitationCard`, `ShareModal` del modelo base |

**Dominio:** nombre en minúsculas y singular (`quinces`, `boda`, `bautizo`).

## Estructura obligatoria por componente

```
src/components/<ubicacion>/<Componente>/
├── <Componente>.tsx              # componente (obligatorio)
├── <Componente>.types.ts         # tipos/props del componente
├── <Componente>.variants.ts      # variantes visuales con cva (si aplica)
├── <Componente>.helpers.ts       # helpers privados del componente
├── <Componente>.constants.ts     # constantes privadas del componente
└── <Componente>.test.tsx         # test de integración (obligatorio)
```

### Reglas de archivos

- **`.tsx`**: solo JSX, composición y props. Sin lógica compleja inline.
- **`.types.ts`**: props, variantes y tipos locales del componente.
- **`.variants.ts`**: variantes visuales con `class-variance-authority` (`cva`). Clases base + mapa de variantes. Derivar el tipo de variante con `VariantProps`.
- **`.helpers.ts`**: funciones puras usadas solo por ese componente.
- **`.constants.ts`**: copy, labels, mapas de configuración y valores fijos **no visuales** del componente. **No** guardar clases Tailwind estáticas aquí.
- Crear `.helpers.ts`, `.variants.ts` o `.constants.ts` **solo si aportan valor**. No archivos vacíos. Un componente puede tener **ambos** `.variants.ts` y `.constants.ts` a la vez cuando aplique.

### `.variants.ts` vs clases directas vs `.constants.ts`

| Caso                                             | Dónde                              |
| ------------------------------------------------ | ---------------------------------- |
| Props visuales con variantes (`variant`, `size`) | `Componente.variants.ts` con `cva` |
| Clases estáticas (aunque se repitan)             | Directo en el JSX del `.tsx`       |
| Copy, labels, aria-labels, mensajes              | `Componente.constants.ts`          |

- **No** poner mapas de variantes Tailwind en `.constants.ts`; van en `.variants.ts` con `cva`.
- **No** extraer clases Tailwind a constantes “por limpieza”; usarlas en el markup.

### Qué NO va dentro del componente

| Si se reutiliza en…                  | Ubicación                              |
| ------------------------------------ | -------------------------------------- |
| Varios componentes del mismo dominio | `src/constants/<dominio>.constants.ts` |
| Varios dominios o capas              | `src/types/<dominio>.types.ts`         |
| Lógica de negocio compartida         | `src/utils/<dominio>.utils.ts`         |
| Utilidad técnica (ej. `cn`, parsers) | `src/libs/`                            |

## Tests de integración

Cada componente nuevo o modificado debe incluir/actualizar `<Componente>.test.tsx` colocado en su carpeta.

**Probar siempre:**

- Render básico con props mínimas
- Variantes o estados relevantes
- Interacción del usuario (`click`, `type`) si aplica
- Accesibilidad básica (`getByRole`, labels)

**Stack:** Vitest + Testing Library. Setup en `src/test/setup.ts`.

**No testear con Vitest:** páginas Server Component async (usar E2E si se requiere).

## Convenciones de código

- Imports con alias `@/` (nunca rutas relativas profundas entre capas).
- Importar componentes por ruta explícita al archivo: `@/components/ui/Button/Button`.
- No importar `.helpers.ts`, `.variants.ts`, `.constants.ts` ni `.types.ts` de **otros** componentes.
- `'use client'` solo cuando el componente use hooks, eventos o APIs del browser.
- Mantener el diff mínimo; seguir estilo Biome del proyecto.
- Preferir tokens Tailwind del tema antes de colores hardcodeados:
  - **ui / global** → `base-*` (negro, blanco, grises)
  - **dominio / página temática** → tokens del dominio (ej. `invitation-*`)
- **Usar arrow functions** para componentes, helpers, utils y libs. No usar `function` declarations.
- **Usar `class-variance-authority` (`cva`)** para variantes visuales de componentes. Definir en `Componente.variants.ts`.

### Arrow functions (obligatorio)

Toda función — componente React, helper, utilidad pura o lib — debe declararse como **arrow function**.

```tsx
// ✅ Componente
export const Button = ({ variant = 'primary', ...props }: ButtonProps) => {
  return <button {...props} />
}

// ✅ Composición de clases en el componente
export const Button = ({ variant, className, ...props }: ButtonProps) => {
  return (
    <button className={cn(buttonVariants({ variant }), className)} {...props} />
  )
}

export const formatInvitationDate = (date: Date): string => {
  return new Intl.DateTimeFormat('es-MX', { ... }).format(date)
}
```

```tsx
// ❌ Evitar function declarations
export function Button() { ... }
function getButtonClassName() { ... }
export function formatInvitationDate(date: Date) { ... }
```

**Páginas y layouts de Next.js:** usar arrow function y exportar por separado si hace falta `default`:

```tsx
const QuinceBasePage = () => {
	return <main>...</main>
}

export default QuinceBasePage
```

**Al tocar código existente** con `function`, convertirlo a arrow function dentro del mismo cambio.

**Excepciones:** no aplica a generadores de config (`next.config.ts`, `vitest.config.mts`) ni a APIs que exijan `function` por contrato externo.

## Revisión y corrección de lints de Tailwind CSS

Obligatorio en **todo cambio que toque clases, estilos o `globals.css`**.

### Comandos de verificación (en este orden)

```bash
pnpm lint          # Biome: formato, JS/TS/CSS (incluye globals.css)
pnpm lint:fix      # Corregir lo que Biome pueda auto-arreglar
pnpm build         # Tailwind v4 valida clases inválidas en compilación
pnpm test:run      # Confirmar que tests siguen pasando tras cambios de estilo
```

Si el editor reporta diagnósticos en archivos tocados, revisarlos y corregirlos antes de cerrar el cambio.

### Qué revisar en clases Tailwind

| Revisión                                                   | Acción                                                                   |
| ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| Clase inexistente o typo                                   | Corregir o reemplazar por utilidad válida de Tailwind v4                 |
| Color/valor hardcodeado (`bg-[#f0a]`, `text-pink-300`)     | Migrar a token: `base-*` (ui/global) o `invitation-*` (dominio)          |
| Clases duplicadas o conflictivas (`p-4 p-2`, `block flex`) | Unificar; usar `cn()` de `@/libs/cn` en clases dinámicas                 |
| Clases base repetidas en varios componentes                | Extraer a `Componente.variants.ts` con `cva`                             |
| Mapas manuales de variantes en `.constants.ts`             | Migrar a `Componente.variants.ts` con `cva`                              |
| Utilidades deprecadas de v3 (`bg-gradient-*`)              | Usar equivalente v4 (`bg-linear-*`)                                      |
| `@apply` innecesario                                       | Preferir clases en JSX; reservar `@apply` solo en CSS global justificado |
| Clases dinámicas construidas por string (`bg-${color}`)    | Evitar: Tailwind no las detecta; usar `cva` en `.variants.ts`            |

### Tokens del tema (fuente de verdad)

Definir colores, fuentes y spacing compartidos en [`src/app/globals.css`](src/app/globals.css) dentro de `@theme`:

```css
@theme {
	--color-invitation-bg: oklch(...);
	--color-invitation-accent: oklch(...);
}
```

Luego consumir como `bg-invitation-bg`, `text-invitation-accent`, etc.

### Dónde va cada estilo

| Tipo                               | Ubicación                          |
| ---------------------------------- | ---------------------------------- |
| Tokens globales del diseño         | `src/app/globals.css` → `@theme`   |
| Variantes visuales (cva)           | `Componente.variants.ts`           |
| Constantes privadas del componente | `Componente.constants.ts`          |
| Composición de clases              | `Componente.helpers.ts` con `cn()` |
| Utilidad técnica de clases         | `src/libs/cn.ts`                   |

### Corrección de errores comunes

- **`Cannot apply unknown utility class`** → clase typo o token no definido en `@theme`; corregir nombre o agregar token.
- **Clase no aplica en runtime** → clase dinámica por interpolación; reemplazar por `cva` en `.variants.ts`.
- **Conflicto de estilos** → usar `cn()` con `tailwind-merge` en lugar de concatenar strings.
- **Biome/CSS** → `@import "tailwindcss"` y `@theme` son válidos; no reactivar reglas que los bloqueen.

## Flujo al implementar un cambio

Copia y completa este checklist:

```
- [ ] Ubicación correcta (ui / global / dominio)
- [ ] Carpeta Componente con archivos necesarios (.tsx, .types, .test)
- [ ] Lógica compartida extraída a types/utils/constants/libs según alcance
- [ ] Clases Tailwind revisadas (`base-*` en ui/global; tokens de dominio en páginas/dominio)
- [ ] Variantes visuales definidas con `cva` en `Componente.variants.ts` (si aplica)
- [ ] Constantes privadas del componente en `Componente.constants.ts` (si aplica)
- [ ] Funciones nuevas o tocadas usan arrow functions (no `function`)
- [ ] Test de integración creado o actualizado
- [ ] pnpm lint pasa
- [ ] pnpm build pasa (valida Tailwind)
- [ ] pnpm test:run pasa
```

## Ejemplos del proyecto

Ver [examples.md](examples.md) para referencias reales (`Button`, `InvitationCard`, `InvitationHero`).

## Anti-patrones

- ❌ `src/components/Button.tsx` (componente suelto sin carpeta)
- ❌ Tests en `__tests__/` separados del componente
- ❌ Lógica de dominio dentro de `src/components/ui/`
- ❌ Tipos globales dentro de `Componente.types.ts`
- ❌ Utilidades técnicas en `src/utils/` (van en `src/libs/`)
- ❌ Omitir test al agregar o modificar un componente
- ❌ Colores hardcodeados cuando existe token `base-*` o de dominio
- ❌ Usar `invitation-*` en componentes `ui` o `global` (van con `base-*`)
- ❌ Clases Tailwind dinámicas por interpolación de strings
- ❌ Cerrar un cambio de UI sin ejecutar `pnpm lint` y `pnpm build`
- ❌ Mapas manuales de variantes Tailwind en `.constants.ts` (usar `cva` en `.variants.ts`)
- ❌ `export function Componente()` o `function helper()` (usar arrow functions)

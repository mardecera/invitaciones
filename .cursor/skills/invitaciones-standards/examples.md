# Ejemplos — Estándares Invitaciones

## Button (ui)

```
src/components/ui/Button/
├── Button.tsx
├── Button.types.ts
├── Button.variants.ts
└── Button.test.tsx
```

- `Button.variants.ts` → `buttonVariants` con `cva` (clases base + variantes `primary` / `ghost`)
- `Button.types.ts` → `ButtonProps` (`ComponentProps` + `VariantProps` + `asChild`), `ButtonVariant`
- `Button.tsx` → compone clases con `cn(buttonVariants({ variant }), className)`
- `Button.constants.ts` → no aplica hoy; crear solo si el componente necesita constantes propias no-variante
- `Button.helpers.ts` → no aplica hoy; crear solo si hay lógica pura reutilizable dentro del componente

## InvitationCard (invitación específica)

```
src/components/quinces/maria-fernanda-quinces/InvitationCard/
├── InvitationCard.tsx
├── InvitationCard.types.ts
├── InvitationCard.helpers.ts
└── InvitationCard.test.tsx
```

- Clases Tailwind estáticas → directo en el JSX
- Datos del evento → `src/constants/maria-fernanda-quince.constants.ts`
- Tipo compartido → `src/types/invitacion.types.ts`
- Formateo de fecha → `src/utils/date.utils.ts`
- Componentes de una invitación concreta → `src/components/quinces/<slug-invitacion>/`

## InvitationHero (invitación específica)

Misma estructura que `InvitationCard` en `src/components/quinces/maria-fernanda-quinces/InvitationHero/`.

- Subtítulo por defecto y clases → en el `.tsx` (no extraer clases a constants)
- `InvitationHero.variants.ts` → solo si adopta props con variantes visuales (`cva`)

El nombre llega por props desde la página.

## Página que compone componentes

```tsx
// src/app/(invitaciones)/(quinces)/maria-fernanda-quinces/page.tsx
import { Button } from "@/components/ui/Button/Button"
import { InvitationCard } from "@/components/quinces/maria-fernanda-quinces/InvitationCard/InvitationCard"
import { InvitationHero } from "@/components/quinces/maria-fernanda-quinces/InvitationHero/InvitationHero"
import { MARIA_FERNANDA_QUINCE } from "@/constants/quinces.constants"
```

La página orquesta; no contiene lógica de presentación ni estilos complejos.

```tsx
const MariaFernandaQuincePage = () => {
	return (
		<main className="flex flex-1 flex-col gap-8">
			<InvitationHero nombre={MARIA_FERNANDA_QUINCE.nombre} />
			<InvitationCard invitacion={MARIA_FERNANDA_QUINCE} />
		</main>
	)
}

export default MariaFernandaQuincePage
```

## Arrow functions — ejemplos

```tsx
// Componente
export const InvitationHero = ({ nombre }: InvitationHeroProps) => {
  return <header>...</header>
}

// Util pura
export const formatInvitationDate = (date: Date): string => {
  return new Intl.DateTimeFormat('es-MX', { ... }).format(date)
}
```

## Test mínimo de referencia

```tsx
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { InvitationHero } from "./InvitationHero"

describe("InvitationHero", () => {
	it("muestra el nombre del festejado", () => {
		render(<InvitationHero nombre="María Fernanda" />)
		expect(
			screen.getByRole("heading", { name: "María Fernanda" }),
		).toBeInTheDocument()
	})
})
```

## Cuándo crear un nuevo dominio

Crear `src/components/<dominio>/` cuando:

- El componente es específico de un tipo de evento (quinces, boda, etc.)
- No tiene sentido reutilizarlo en otro contexto sin cambios de negocio

No crear dominio nuevo para variantes menores; usar props o constantes dentro del dominio existente.

## Tailwind CSS — `.variants.ts` y `.constants.ts`

```ts
// Button.variants.ts — variantes visuales con cva
import { cva } from "class-variance-authority"

export const buttonVariants = cva(
	"inline-flex items-center justify-center rounded-full px-6 py-3",
	{
		variants: {
			variant: {
			primary: "bg-base-accent text-base-inverse hover:opacity-90",
			ghost:
				"border border-base-border bg-transparent text-base-text hover:bg-base-gray-100",
			},
		},
		defaultVariants: {
			variant: "primary",
		},
	},
)

// InvitationHero.tsx — clases estáticas directo en el JSX
<header className="rounded-3xl border border-invitation-accent/40 bg-invitation-accent/20 px-6 py-10 text-center">

// Button.tsx — composición de clases en el componente
import { cn } from "@/libs/cn"
className={cn(buttonVariants({ variant }), className)}
```

**Lint de Tailwind en este proyecto:** no hay plugin ESLint de Tailwind. La validación ocurre con Biome (CSS/TS) + compilación de Next.js/Tailwind v4 en `pnpm build`. Siempre correr ambos tras cambios de estilos.

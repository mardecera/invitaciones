# Ejemplos — Estándares Invitaciones

## Button (ui)

```
src/components/ui/Button/
├── Button.tsx
├── Button.types.ts
├── Button.helpers.ts
├── Button.constants.ts
└── Button.test.tsx
```

- `Button.constants.ts` → clases base y mapa de variantes
- `Button.helpers.ts` → `getButtonClassName()`
- `Button.types.ts` → `ButtonProps`, `ButtonVariant`
- Usa `cn` de `@/libs/cn` para merge de clases

## InvitationCard (dominio quinces)

```
src/components/quinces/components/InvitationCard/
├── InvitationCard.tsx
├── InvitationCard.types.ts
├── InvitationCard.helpers.ts
├── InvitationCard.constants.ts
└── InvitationCard.test.tsx
```

- Datos del evento → `src/components/quinces/constants/quinces.constants.ts`
- Tipo compartido → `src/types/invitacion.types.ts`
- Formateo de fecha → `src/utils/date.utils.ts`

## InvitationHero (dominio quinces)

Misma estructura. El subtítulo por defecto vive en `InvitationHero.constants.ts`; el nombre llega por props desde la página.

## Página que compone componentes

```tsx
// src/app/(invitaciones)/(quinces)/maria-fernanda-quinces/page.tsx
import { Button } from "@/components/ui/Button/Button"
import { InvitationCard } from "@/components/quinces/components/InvitationCard/InvitationCard"
import { InvitationHero } from "@/components/quinces/components/InvitationHero/InvitationHero"
import { MARIA_FERNANDA_QUINCE } from "@/components/quinces/constants/quinces.constants"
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

## Tailwind CSS — ejemplo de clases en constants

```ts
// Button.constants.ts
export const BUTTON_VARIANTS = {
	primary: "bg-invitation-accent text-white hover:opacity-90",
	ghost: "border border-invitation-accent bg-transparent text-invitation-text",
}

// Button.helpers.ts
import { cn } from "@/libs/cn"
export const getButtonClassName = (variant, className) => {
	return cn(BUTTON_BASE_CLASSES, BUTTON_VARIANTS[variant], className)
}
```

**Lint de Tailwind en este proyecto:** no hay plugin ESLint de Tailwind. La validación ocurre con Biome (CSS/TS) + compilación de Next.js/Tailwind v4 en `pnpm build`. Siempre correr ambos tras cambios de estilos.

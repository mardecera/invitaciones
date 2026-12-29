<h1 align="center">
  <a href="https://invitaciones-jet.vercel.app/">
    <img src="./docs/banner.webp" width="100%" alt="Invitaciones digitales — sobre de papel con sello de cera roja">
  </a>
</h1>

<p align="center">
  <a href="https://nextjs.org/docs"><img alt="Next.js" src="https://img.shields.io/github/package-json/dependency-version/mardecera/invitaciones/next?style=flat-square&amp;label=Next.js&amp;logo=nextdotjs&amp;logoColor=white&amp;color=8C3029&amp;labelColor=492923"></a>
  <a href="https://react.dev/"><img alt="React" src="https://img.shields.io/github/package-json/dependency-version/mardecera/invitaciones/react?style=flat-square&amp;label=React&amp;logo=react&amp;logoColor=white&amp;color=8C3029&amp;labelColor=492923"></a>
  <a href="https://www.typescriptlang.org/docs/"><img alt="TypeScript" src="https://img.shields.io/github/package-json/dependency-version/mardecera/invitaciones/dev/typescript?style=flat-square&amp;label=TypeScript&amp;logo=typescript&amp;logoColor=white&amp;color=8C3029&amp;labelColor=492923"></a>
  <a href="https://tailwindcss.com/docs"><img alt="Tailwind CSS" src="https://img.shields.io/github/package-json/dependency-version/mardecera/invitaciones/dev/tailwindcss?style=flat-square&amp;label=Tailwind%20CSS&amp;logo=tailwindcss&amp;logoColor=white&amp;color=8C3029&amp;labelColor=492923"></a>
  <a href="https://threejs.org/docs/"><img alt="Three.js" src="https://img.shields.io/github/package-json/dependency-version/mardecera/invitaciones/three?style=flat-square&amp;label=Three.js&amp;logo=threedotjs&amp;logoColor=white&amp;color=8C3029&amp;labelColor=492923"></a>
  <a href="https://gsap.com/docs/v3/"><img alt="GSAP" src="https://img.shields.io/github/package-json/dependency-version/mardecera/invitaciones/gsap?style=flat-square&amp;label=GSAP&amp;logo=gsap&amp;logoColor=white&amp;color=8C3029&amp;labelColor=492923"></a>
</p>

<p align="center">
  <a href="#desarrollo-local">Desarrollo local</a>
  &nbsp; · &nbsp;
  <a href="#arquitectura">Arquitectura</a>
  &nbsp; · &nbsp;
  <a href="#nuevas-invitaciones">Nuevas invitaciones</a>
  &nbsp; · &nbsp;
  <a href="#verificación">Verificación</a>
</p>

Aplicación de invitaciones digitales con **Next.js (App Router)**.
Cada página combina los datos de un evento con una plantilla reutilizable. El catálogo define qué rutas se enlazan desde la interfaz.

## Desarrollo local

Entorno recomendado: [Node.js](https://nodejs.org/) 24 LTS (desde 24.15) y [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/mardecera/invitaciones.git
cd invitaciones
pnpm install --frozen-lockfile
pnpm dev
```

El servidor de desarrollo usa Turbopack y escucha por defecto en [localhost:3000](http://localhost:3000).

## Arquitectura

- **[Rutas](./src/app).** El grupo `(sitio)` define la identidad editorial **Umbral**: portada (`/`), catálogos (`/cumpleanos`, `/quinces`) y componentes en [`src/components/global`](./src/components/global). El grupo `(invitaciones)` contiene las piezas de evento (`/cumpleanos/base`, `/cumpleanos/princesa`, `/quinces/base`) con su tipografía y paleta propias. El marco rosa de quince años vive en [`(invitaciones)/quinces/base/layout.tsx`](<./src/app/(invitaciones)/quinces/base/layout.tsx>), no en el catálogo.
- **[Datos](./src/constants).** Cada evento tiene un archivo `*.constants.ts` con un objeto que satisface `InvitationData` o `BirthdayData`. Los [tipos compartidos](./src/types/invitacion.types.ts) definen el contrato entre los datos y la plantilla.
- **[Componentes](./src/components).** Los modelos viven en `<dominio>/<modelo>/` y reciben los datos por props. Usa `<dominio>/components/` para piezas compartidas dentro de una categoría, `global/` para componentes transversales y `ui/` para elementos genéricos.
- **[Estilos](./src/app/globals.css).** Define los tokens compartidos en `@theme`. Mantén los módulos CSS específicos junto al componente que los utiliza.

### Renderizado y animaciones

Limita `'use client'` a los componentes que requieren estado, eventos o APIs del navegador.
En la [página base](<./src/app/(invitaciones)/cumpleanos/base/page.tsx>), `BirthdayDetails` se renderiza en el servidor y se pasa como `children` a `BirthdayInvitation`.

[useBirthdayEnvelope](./src/components/cumpleanos/base/BirthdayInvitation/useBirthdayEnvelope.ts) carga la escena de Three.js y GSAP mediante `import()` y libera sus recursos al terminar o desmontar el componente. Si falta WebGL 2 o se solicita movimiento reducido, omite la carga de la escena.

## Nuevas invitaciones

Si solo cambia el contenido, reutiliza la plantilla existente. Para añadir `/cumpleanos/lucia`:

1. Crea `src/constants/cumpleanos-lucia.constants.ts` a partir de los [datos base](./src/constants/cumpleanos-base.constants.ts). Conserva `satisfies BirthdayData` y usa la fecha `AAAA-MM-DD` y la hora `HH:mm` locales del evento.
2. Crea `src/app/(invitaciones)/cumpleanos/lucia/page.tsx` a partir de la página base e importa `birthday` desde `@/constants/cumpleanos-lucia.constants`.
3. Para incluir la ruta en el catálogo, añade `{ label: "Cumpleaños de Lucía", href: "/cumpleanos/lucia" }` a `birthdayCatalog.models` en [catalogo.constants.ts](./src/constants/catalogo.constants.ts).
4. Añade una [prueba de integración](<./src/app/(invitaciones)/cumpleanos/base/page.test.tsx>) junto a la página. Si el diseño es nuevo, crea su carpeta en `src/components/cumpleanos/` y coloca cada `*.test.tsx` junto a su componente.

Para añadir `/quinces/lucia`:

1. Crea `src/constants/quinces-lucia.constants.ts` a partir de los [datos base](./src/constants/quinces-base.constants.ts). Conserva `satisfies InvitationData`.
2. Crea `src/app/(invitaciones)/quinces/lucia/page.tsx` a partir de la [página base](<./src/app/(invitaciones)/quinces/base/page.tsx>) e importa `quince` desde `@/constants/quinces-lucia.constants`.
3. Para incluir la ruta en el catálogo, añade `{ label: "Quince años de Lucía", href: "/quinces/lucia" }` a `quinceCatalog.models` en [catalogo.constants.ts](./src/constants/catalogo.constants.ts).
4. Añade una [prueba de integración](<./src/app/(invitaciones)/quinces/base/page.test.tsx>) junto a la página. Si el diseño es nuevo, crea su carpeta en `src/components/quinces/` y coloca cada `*.test.tsx` junto a su componente.

> [!IMPORTANT]
> El catálogo controla la navegación, no el acceso. Tanto el repositorio como las rutas sin listar son públicos. Usa datos ficticios en los ejemplos.

## Verificación

```bash
pnpm lint      # Formato y análisis estático con Biome
pnpm build     # Compilación de producción y comprobación de tipos
pnpm test:run  # Pruebas con Vitest y Testing Library
```

Durante el desarrollo, `pnpm test` ejecuta Vitest en modo interactivo. Para limitar la ejecución a un modelo, usa `pnpm test:run src/components/cumpleanos/base`.

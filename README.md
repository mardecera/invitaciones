<h1 align="center">
  <a href="https://invitaciones-jet.vercel.app/">
    <img src="./docs/banner.webp" width="100%" alt="Invitaciones digitales — sobre de papel con sello de cera roja">
  </a>
</h1>

<p align="center">
  <a href="https://invitaciones-jet.vercel.app/cumpleanos/base"><strong>Abrir el sobre de Sofía</strong></a>
  &nbsp; · &nbsp;
  <a href="https://invitaciones-jet.vercel.app/cumpleanos">Ver catálogo</a>
  &nbsp; · &nbsp;
  <a href="#desarrollo-local">Desarrollo local</a>
</p>

**Plantillas de invitaciones para cumpleaños y quince años.** Cada celebración tiene su propia URL.
Puedes cambiar los nombres, la fecha y el lugar sin tocar el diseño ni las animaciones.

## Prueba las invitaciones

- **[Sofía cumple 30](https://invitaciones-jet.vercel.app/cumpleanos/base)** — Toca el sello de cera para romperlo y sacar la carta del sobre. Dentro encontrarás la dedicatoria, los pases, el calendario con el día marcado, la ubicación y las ideas de regalo.
- **[Los quince de María Fernanda](https://invitaciones-jet.vercel.app/maria-fernanda-quinces)** — Consulta la fecha y el lugar. El botón de compartir abre el menú del dispositivo o permite copiar el enlace.

La carta de cumpleaños también se abre con **Enter** o **Espacio**. Si el dispositivo no admite WebGL o tiene activada la preferencia de movimiento reducido, se muestra el contenido sin animación.

## Desarrollo local

Entorno recomendado: [Node.js](https://nodejs.org/) 24 LTS (desde 24.15) y [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/mardecera/invitaciones.git
cd invitaciones
pnpm install --frozen-lockfile
pnpm dev
```

Abre [localhost:3000](http://localhost:3000) o entra directamente al [sobre de cumpleaños](http://localhost:3000/cumpleanos/base).

## Crea una invitación con el modelo base

Por ejemplo, para publicar `/cumpleanos/lucia` sin modificar la invitación de Sofía:

1. **Datos.** Copia [cumpleanos-base.constants.ts](./src/constants/cumpleanos-base.constants.ts) a `src/constants/cumpleanos-lucia.constants.ts`. Conserva la exportación `birthday` y cambia los valores. Usa la fecha `AAAA-MM-DD` y la hora `HH:mm` locales del evento.
2. **Página.** Copia [la página base](./src/app/cumpleanos/base/page.tsx) a `src/app/cumpleanos/lucia/page.tsx`. Cambia el origen de la importación de `birthday` a `@/constants/cumpleanos-lucia.constants`. El título, el sobre y el calendario se actualizan con esos datos.
3. **Catálogo opcional.** Para mostrar un botón en `/cumpleanos`, añade `{ label: "Cumpleaños de Lucía", href: "/cumpleanos/lucia" }` a `birthdayCatalog.models` en [catalogo.constants.ts](./src/constants/catalogo.constants.ts). Si solo compartirás el enlace, omite este paso. También puedes quitar `footer` y sus importaciones de la página.
4. **Prueba.** Adapta la [prueba del modelo base](./src/app/cumpleanos/base/page.test.tsx) a la nueva ruta. Comprueba los destinatarios, los pases y la fecha antes de compartirla.

> [!IMPORTANT]
> Una invitación fuera del catálogo sigue siendo pública. El código de este repositorio también es público: usa datos ficticios en los ejemplos y no subas información privada de tus invitados.

## Cómo está organizado

El proyecto usa **Next.js 16** con App Router, **React 19**, **TypeScript** y **Tailwind CSS 4**.

- [Rutas y páginas](./src/app): las páginas de servidor combinan datos y componentes. Los grupos entre paréntesis, como `(quinces)`, comparten un diseño sin añadir segmentos a la URL.
- [Datos](./src/constants) y [tipos](./src/types/invitacion.types.ts): cada evento tiene su propio contenido. El catálogo solo contiene etiquetas y rutas. Las fechas se formatean en [date.utils.ts](./src/utils/date.utils.ts).
- [Componentes](./src/components): cada modelo vive en `<dominio>/<modelo>/`. Las piezas genéricas están en `ui/` y los componentes compartidos entre dominios, en `global/`.
- [Sobre interactivo](./src/components/cumpleanos/base/BirthdayInvitation): Three.js dibuja los fragmentos de cera y el confeti. GSAP sincroniza la ruptura, la solapa y la salida de la carta. La escena se carga bajo demanda y se libera al terminar.
- [Estilos](./src/app/globals.css): colores y tipografías compartidos. Los estilos específicos y las pruebas de cada componente viven junto a él.

## Verificación

```bash
pnpm lint      # Formato y análisis estático con Biome
pnpm build     # Compilación de producción y comprobación de tipos
pnpm test:run  # Pruebas con Vitest y Testing Library
```

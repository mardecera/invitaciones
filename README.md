# Invitaciones digitales

Aplicación Next.js con App Router. El inicio (`/`) enlaza a los catálogos, como
`/cumpleanos`. Cada catálogo muestra un botón por modelo. Las invitaciones con
enlace directo, como `/maria-fernanda-quinces`, no se listan automáticamente.
Omitir una ruta del catálogo no restringe el acceso a su URL.

## Desarrollo

```bash
pnpm install
pnpm dev
```

Abre [localhost:3000](http://localhost:3000). Antes de publicar ejecuta
`pnpm lint`, `pnpm build` y `pnpm test:run`.

## Estructura

- `src/app/`: las páginas de servidor seleccionan los datos, definen metadatos
  y componen los componentes. Un segmento como `cumpleanos` aparece en la URL;
  un grupo como `(quinces)` permite compartir un diseño sin cambiarla.
- `src/constants/catalogo.constants.ts`: categorías y modelos que se muestran
  en la navegación. Solo contiene etiquetas y rutas, no datos de invitados.
- `src/constants/<evento>.constants.ts`: contenido de un evento con los tipos
  de `src/types/invitacion.types.ts`. Usa fecha `AAAA-MM-DD` y hora `HH:mm`
  locales del evento. El formato de fecha se comparte en `src/utils/date.utils.ts`.
- `src/components/<dominio>/<modelo>/`: presentación por modelo. Los componentes
  reciben datos por props. Lo compartido dentro del dominio va en
  `src/components/<dominio>/components/`; las piezas genéricas en `ui/` y
  los componentes transversales en `global/`.
- `src/app/globals.css`: tokens de diseño. Los estilos específicos de cada
  componente y sus pruebas de integración se guardan junto a él.

## Añadir una invitación

1. Crea los datos del evento siguiendo `src/constants/cumpleanos-base.constants.ts`.
2. Crea una página para la nueva URL siguiendo `src/app/cumpleanos/base/page.tsx`.
   Si solo cambian los datos, reutiliza los mismos componentes. El pie de regreso
   al catálogo es opcional para las invitaciones directas.
3. Si el modelo se debe mostrar en el catálogo, añade su etiqueta y URL a
   `birthdayCatalog.models`. Para otra categoría, crea su página y regístrala en
   `publicCatalogs`.
4. Prueba la composición de la página y la navegación. Si creas un diseño
   distinto, añade las pruebas de sus componentes en su propia carpeta.

En el modelo base, `BirthdayInvitation` controla el sobre y recibe la carta
renderizada en el servidor como `children`. `useBirthdayEnvelope` carga la escena
de Three.js y GSAP bajo demanda y libera sus recursos. Sin WebGL o con movimiento
reducido, el mismo botón abre directamente la carta.

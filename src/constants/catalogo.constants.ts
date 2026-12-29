// Solo navegación pública. Los datos de los eventos se importan en sus páginas.
export const birthdayCatalog = {
  label: "Cumpleaños",
  href: "/cumpleanos",
  title: "Modelos de cumpleaños",
  models: [{ label: "Ejemplo base", href: "/cumpleanos/base" }],
} as const;

export const publicCatalogs = [birthdayCatalog];

// Solo navegación pública. Los datos de los eventos se importan en sus páginas.
export const birthdayCatalog = {
  label: "Cumpleaños",
  href: "/cumpleanos",
  title: "Modelos de cumpleaños",
  models: [
    { label: "Ejemplo base", href: "/cumpleanos/base" },
    { label: "Princesa", href: "/cumpleanos/princesa" },
  ],
} as const;

export const quinceCatalog = {
  label: "Quince años",
  href: "/quinces",
  title: "Modelos de quince años",
  models: [{ label: "Ejemplo base", href: "/quinces/base" }],
} as const;

export const publicCatalogs = [birthdayCatalog, quinceCatalog];

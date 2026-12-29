import type { Metadata } from "next";
import { CatalogIndex } from "@/components/global/CatalogIndex/CatalogIndex";
import { SITE_NAME } from "@/components/global/SiteHeader/SiteHeader.constants";
import { publicCatalogs } from "@/constants/catalogo.constants";

export const metadata: Metadata = {
  title: { absolute: SITE_NAME },
  description:
    "Galería de invitaciones digitales para explorar modelos de evento.",
};

const HomePage = () => (
  <>
    <div className="mb-12 max-w-lg">
      <p className="text-sm font-medium tracking-[0.2em] text-site-muted uppercase">
        Galería
      </p>
      <h1 className="mt-3 text-balance text-3xl font-medium tracking-tight text-site-text sm:text-4xl">
        Invitaciones digitales
      </h1>
      <p className="mt-4 text-base leading-relaxed text-site-muted">
        Elige una celebración para explorar los modelos disponibles.
      </p>
    </div>
    <CatalogIndex
      ariaLabel="Celebraciones"
      items={publicCatalogs.map((catalog, position) => ({
        index: String(position + 1).padStart(2, "0"),
        label: catalog.label,
        href: catalog.href,
      }))}
    />
  </>
);

export default HomePage;

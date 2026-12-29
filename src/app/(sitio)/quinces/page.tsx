import type { Metadata } from "next";
import { CatalogIndex } from "@/components/global/CatalogIndex/CatalogIndex";
import { quinceCatalog } from "@/constants/catalogo.constants";

export const metadata: Metadata = { title: quinceCatalog.title };

const QuinceCatalogPage = () => (
  <>
    <h1 className="mb-10 text-balance text-3xl font-medium tracking-tight text-site-text">
      {quinceCatalog.title}
    </h1>
    <CatalogIndex
      ariaLabel={quinceCatalog.title}
      items={quinceCatalog.models}
      backHref="/"
      backLabel="Volver al inicio"
    />
  </>
);

export default QuinceCatalogPage;

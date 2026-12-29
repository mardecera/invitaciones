import type { Metadata } from "next";
import { CatalogIndex } from "@/components/global/CatalogIndex/CatalogIndex";
import { birthdayCatalog } from "@/constants/catalogo.constants";

export const metadata: Metadata = { title: birthdayCatalog.title };

const BirthdayCatalogPage = () => (
  <>
    <h1 className="mb-10 text-balance text-3xl font-medium tracking-tight text-site-text">
      {birthdayCatalog.title}
    </h1>
    <CatalogIndex
      ariaLabel={birthdayCatalog.title}
      items={birthdayCatalog.models}
      backHref="/"
      backLabel="Volver al inicio"
    />
  </>
);

export default BirthdayCatalogPage;

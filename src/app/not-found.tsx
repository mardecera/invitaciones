import Link from "next/link";
import { SiteShell } from "@/components/global/SiteShell/SiteShell";
import { siteFont } from "@/libs/site-font";

const NotFound = () => (
  <div className={`${siteFont.variable} ${siteFont.className} font-site`}>
    <SiteShell>
      <p className="text-sm font-medium tracking-[0.2em] text-site-muted uppercase">
        Página no encontrada
      </p>
      <h1 className="mt-3 text-3xl font-medium text-site-text">404</h1>
      <p className="mt-4 max-w-md text-site-muted">
        La ruta que buscas no está disponible en Umbral.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 text-sm text-site-muted transition hover:text-site-text"
      >
        <span aria-hidden="true">←</span>
        Volver al inicio
      </Link>
    </SiteShell>
  </div>
);

export default NotFound;

import Link from "next/link";
import { SITE_HEADER_HOME_ARIA, SITE_NAME } from "./SiteHeader.constants";

export const SiteHeader = () => (
  <header className="border-b border-site-border pb-6">
    <Link
      href="/"
      aria-label={SITE_HEADER_HOME_ARIA}
      className="inline-block text-lg font-medium tracking-[0.18em] text-site-text uppercase transition hover:text-site-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-site-accent"
    >
      {SITE_NAME}
    </Link>
  </header>
);

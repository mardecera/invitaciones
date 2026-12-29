import Link from "next/link";
import type { CatalogIndexProps } from "./CatalogIndex.types";

export const CatalogIndex = ({
  ariaLabel,
  items,
  backHref,
  backLabel,
}: CatalogIndexProps) => (
  <>
    <nav aria-label={ariaLabel} className="flex flex-col">
      <ul className="divide-y divide-site-border border-y border-site-border">
        {items.map(({ href, label, index }) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              className="group flex items-baseline justify-between gap-6 py-5 transition hover:bg-site-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-site-accent"
            >
              <span className="flex items-baseline gap-4">
                {index ? (
                  <span className="text-xs font-medium tracking-[0.2em] text-site-muted tabular-nums">
                    {index}
                  </span>
                ) : null}
                <span className="text-lg font-medium text-site-text group-hover:text-site-accent">
                  {label}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="text-site-muted transition group-hover:translate-x-0.5 group-hover:text-site-accent"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    {backHref && backLabel ? (
      <Link
        href={backHref}
        className="mt-10 inline-flex items-center gap-2 text-sm text-site-muted transition hover:text-site-text"
      >
        <span aria-hidden="true">←</span>
        {backLabel}
      </Link>
    ) : null}
  </>
);

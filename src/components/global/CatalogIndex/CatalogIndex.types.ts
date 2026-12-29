export type CatalogIndexItem = {
  href: string;
  label: string;
  index?: string;
};

export type CatalogIndexProps = {
  ariaLabel: string;
  items: readonly CatalogIndexItem[];
  backHref?: string;
  backLabel?: string;
};

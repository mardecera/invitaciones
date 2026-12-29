import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CatalogIndex } from "./CatalogIndex";

describe("CatalogIndex", () => {
  it("lista los accesos con índice editorial", () => {
    render(
      <CatalogIndex
        ariaLabel="Celebraciones"
        items={[
          { index: "01", label: "Cumpleaños", href: "/cumpleanos" },
          { index: "02", label: "Quince años", href: "/quinces" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Celebraciones" });
    expect(within(nav).getAllByRole("link")).toHaveLength(2);
    expect(
      within(nav).getByRole("link", { name: /Cumpleaños/ }),
    ).toHaveAttribute("href", "/cumpleanos");
    expect(screen.getByText("01")).toBeVisible();
  });

  it("puede mostrar un enlace de regreso", () => {
    render(
      <CatalogIndex
        ariaLabel="Modelos"
        items={[{ label: "Ejemplo base", href: "/quinces/base" }]}
        backHref="/"
        backLabel="Volver al inicio"
      />,
    );
    expect(
      screen.getByRole("link", { name: "Volver al inicio" }),
    ).toHaveAttribute("href", "/");
  });
});

import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { publicCatalogs } from "@/constants/catalogo.constants";
import HomePage from "./page";

it("enlaza con el catálogo de cumpleaños", () => {
  render(<HomePage />);
  const nav = within(screen.getByRole("navigation", { name: "Celebraciones" }));
  expect(nav.getAllByRole("link")).toHaveLength(publicCatalogs.length);
  expect(nav.getByRole("link", { name: "Cumpleaños" })).toHaveAttribute(
    "href",
    "/cumpleanos",
  );
  expect(nav.queryByRole("link", { name: /María Fernanda/ })).toBeNull();
});

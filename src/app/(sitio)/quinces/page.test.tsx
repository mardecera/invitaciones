import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { quinceCatalog } from "@/constants/catalogo.constants";
import QuinceCatalogPage from "./page";

it("muestra un acceso directo por modelo sin vistas previas", () => {
  const { container } = render(<QuinceCatalogPage />);
  expect(
    screen.getByRole("heading", { name: "Modelos de quince años" }),
  ).toBeVisible();
  const models = screen.getByRole("navigation", {
    name: "Modelos de quince años",
  });
  expect(within(models).getAllByRole("link")).toHaveLength(
    quinceCatalog.models.length,
  );
  for (const { label, href } of quinceCatalog.models) {
    expect(within(models).getByRole("link", { name: label })).toHaveAttribute(
      "href",
      href,
    );
  }
  expect(
    within(models).getByRole("link", { name: /Ejemplo base/ }),
  ).toHaveAttribute("href", "/quinces/base");
  expect(container.querySelector("img, canvas")).toBeNull();
  expect(
    screen.getByRole("link", { name: "Volver al inicio" }),
  ).toHaveAttribute("href", "/");
});

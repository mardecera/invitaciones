import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { birthdayCatalog } from "@/constants/catalogo.constants";
import BirthdayCatalogPage from "./page";

it("muestra un acceso directo por modelo sin vistas previas", () => {
  const { container } = render(<BirthdayCatalogPage />);
  expect(
    screen.getByRole("heading", { name: "Modelos de cumpleaños" }),
  ).toBeVisible();
  const models = screen.getByRole("navigation", {
    name: "Modelos de cumpleaños",
  });
  expect(within(models).getAllByRole("link")).toHaveLength(
    birthdayCatalog.models.length,
  );
  for (const { label, href } of birthdayCatalog.models) {
    expect(within(models).getByRole("link", { name: label })).toHaveAttribute(
      "href",
      href,
    );
  }
  expect(
    within(models).getByRole("link", { name: /Ejemplo base/ }),
  ).toHaveAttribute("href", "/cumpleanos/base");
  expect(container.querySelector("img, canvas")).toBeNull();
  expect(
    screen.getByRole("link", { name: "Volver al inicio" }),
  ).toHaveAttribute("href", "/");
});

import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { publicCatalogs } from "@/constants/catalogo.constants";
import HomePage from "./page";

it("enlaza con los catálogos editoriales de cumpleaños y quince años", () => {
  render(<HomePage />);
  const nav = within(screen.getByRole("navigation", { name: "Celebraciones" }));
  expect(nav.getAllByRole("link")).toHaveLength(publicCatalogs.length);
  expect(nav.getByRole("link", { name: /Cumpleaños/ })).toHaveAttribute(
    "href",
    "/cumpleanos",
  );
  expect(nav.getByRole("link", { name: /Quince años/ })).toHaveAttribute(
    "href",
    "/quinces",
  );
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Invitaciones digitales",
  );
  expect(screen.queryByRole("img")).toBeNull();
});

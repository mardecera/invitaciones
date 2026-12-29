import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import QuincesLayout from "../layout";
import Page, { metadata } from "./page";

it("presenta los datos de María Fernanda dentro del diseño de quince años", () => {
  render(
    <QuincesLayout>
      <Page />
    </QuincesLayout>,
  );
  expect(metadata.title).toBe("María Fernanda — Mis quince años");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "María Fernanda",
  );
  expect(screen.getByText("Salón Jardín Real, Ciudad de México")).toBeVisible();
  expect(screen.getByRole("button", { name: /compartir/i })).toBeVisible();
});

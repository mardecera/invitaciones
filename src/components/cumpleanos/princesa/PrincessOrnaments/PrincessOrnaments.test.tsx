import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PrincessOrnaments } from "./PrincessOrnaments";

it("muestra el gráfico decorativo de gala", () => {
  render(<PrincessOrnaments kind="gala" />);
  expect(screen.getByRole("presentation").getAttribute("src")).toContain(
    "gala.png",
  );
});

it("muestra el gráfico del salón", () => {
  render(<PrincessOrnaments kind="venue" />);
  expect(screen.getByRole("presentation").getAttribute("src")).toContain(
    "lugar.png",
  );
});

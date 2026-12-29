import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PrincessLetterFrame } from "./PrincessLetterFrame";

it("envuelve el contenido con un marco ornamental", () => {
  render(
    <PrincessLetterFrame>
      <p>Contenido de la carta</p>
    </PrincessLetterFrame>,
  );
  expect(screen.getByText("Contenido de la carta")).toBeVisible();
  expect(
    screen.getAllByRole("presentation", { hidden: true }).length,
  ).toBeGreaterThan(3);
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import PrincessBirthdayPage, { metadata } from "./page";

it("conecta la invitación princesa con su cierre, datos y catálogo", async () => {
  const user = userEvent.setup();
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  render(<PrincessBirthdayPage />);
  expect(metadata.title).toContain("Isabella cumple 15");
  expect(screen.getByText("Para Camila y Renata")).toBeVisible();
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /Isabella cumple 15/ }));
  expect(screen.getByText("Para Camila y Renata · 2 pases")).toBeVisible();
  expect(screen.getByText(/tonos pastel/i)).toBeVisible();
  expect(
    screen.getByRole("link", { name: "Volver a los modelos" }),
  ).toHaveAttribute("href", "/cumpleanos");
  vi.unstubAllGlobals();
});

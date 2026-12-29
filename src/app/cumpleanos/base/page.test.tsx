import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import BirthdayBasePage, { metadata } from "./page";

it("conecta el ejemplo de Sofía con su sobre, sus datos y el catálogo", async () => {
  const user = userEvent.setup();
  render(<BirthdayBasePage />);
  expect(metadata.title).toContain("Sofía cumple 30");
  expect(screen.getByText("Para Ana y Luis")).toBeVisible();
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /Sofía cumple 30/ }));
  expect(screen.getByText("Para Ana y Luis · 2 pases")).toBeVisible();
  expect(
    screen.getByRole("link", { name: "Volver a los modelos" }),
  ).toHaveAttribute("href", "/cumpleanos");
});

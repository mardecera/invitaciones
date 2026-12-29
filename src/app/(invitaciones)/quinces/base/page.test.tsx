import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import QuinceBaseLayout from "./layout";
import QuinceBasePage, { metadata } from "./page";

it("presenta el ejemplo base de Valentina dentro del diseño de quince años", async () => {
  const user = userEvent.setup();
  render(
    <QuinceBaseLayout>
      <QuinceBasePage />
    </QuinceBaseLayout>,
  );
  expect(metadata.title).toBe("Valentina — Mis quince años");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Valentina",
  );
  expect(screen.getByText("Salón Los Olivos, Ciudad de México")).toBeVisible();
  expect(
    screen.getByRole("link", { name: "Volver a los modelos" }),
  ).toHaveAttribute("href", "/quinces");
  await user.click(screen.getByRole("button", { name: /compartir/i }));
  expect(screen.getByText(/\/quinces\/base$/)).toBeVisible();
});

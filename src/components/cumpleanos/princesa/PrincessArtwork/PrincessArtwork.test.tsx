import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PrincessArtwork } from "./PrincessArtwork";

it("presenta la invitación vertical con el medallón y los destinatarios", () => {
  render(<PrincessArtwork guests="Camila y Renata" />);
  expect(screen.getByText("Para Camila y Renata")).toBeVisible();
  expect(screen.getByText("Una invitación de gala")).toBeVisible();
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";

describe("SiteHeader", () => {
  it("muestra el wordmark y enlaza con la portada", () => {
    render(<SiteHeader />);
    expect(
      screen.getByRole("link", { name: /portada de umbral/i }),
    ).toHaveAttribute("href", "/");
    expect(screen.getByText("Umbral")).toBeVisible();
  });
});

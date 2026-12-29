import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteShell } from "./SiteShell";

describe("SiteShell", () => {
  it("presenta la cabecera Umbral y el contenido de la página", () => {
    render(
      <SiteShell>
        <p>Contenido de prueba</p>
      </SiteShell>,
    );
    expect(screen.getByText("Umbral")).toBeVisible();
    expect(screen.getByText("Contenido de prueba")).toBeVisible();
    expect(screen.getByRole("main")).toBeInTheDocument();
  });
});

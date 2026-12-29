import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InvitationHero } from "./InvitationHero";

describe("InvitationHero", () => {
  it("muestra el nombre del festejado", () => {
    render(<InvitationHero name="Valentina" />);

    expect(
      screen.getByRole("heading", { name: "Valentina" }),
    ).toBeInTheDocument();
  });

  it("muestra el subtítulo por defecto", () => {
    render(<InvitationHero name="María Fernanda" />);

    expect(screen.getByText("Mis quince años")).toBeInTheDocument();
  });
});

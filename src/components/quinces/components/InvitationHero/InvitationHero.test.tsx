import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InvitationHero } from "./InvitationHero";

describe("InvitationHero", () => {
  it("muestra el nombre del festejado", () => {
    render(<InvitationHero nombre="María Fernanda" />);

    expect(
      screen.getByRole("heading", { name: "María Fernanda" }),
    ).toBeInTheDocument();
  });

  it("muestra el subtítulo por defecto", () => {
    render(<InvitationHero nombre="María Fernanda" />);

    expect(screen.getByText("Mis quince años")).toBeInTheDocument();
  });

  it("permite personalizar el subtítulo", () => {
    render(
      <InvitationHero nombre="María Fernanda" subtitulo="Una noche especial" />,
    );

    expect(screen.getByText("Una noche especial")).toBeInTheDocument();
  });
});

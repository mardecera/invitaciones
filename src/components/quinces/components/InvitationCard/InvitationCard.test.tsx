import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InvitationCard } from "./InvitationCard";

const invitacion = {
  nombre: "María Fernanda",
  fecha: new Date("2026-09-12T18:00:00"),
  lugar: "Salón Jardín Real, Ciudad de México",
  mensaje: "Te invito a celebrar mis quince años.",
};

describe("InvitationCard", () => {
  it("muestra el mensaje de la invitación", () => {
    render(<InvitationCard invitacion={invitacion} />);

    expect(
      screen.getByText("Te invito a celebrar mis quince años."),
    ).toBeInTheDocument();
  });

  it("muestra la fecha formateada", () => {
    render(<InvitationCard invitacion={invitacion} />);

    expect(screen.getByText(/12 de septiembre de 2026/i)).toBeInTheDocument();
  });

  it("muestra el lugar del evento", () => {
    render(<InvitationCard invitacion={invitacion} />);

    expect(
      screen.getByText("Salón Jardín Real, Ciudad de México"),
    ).toBeInTheDocument();
  });
});

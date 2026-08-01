import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InvitationCard } from "./InvitationCard";

describe("InvitationCard", () => {
  it("muestra el mensaje de la invitación", () => {
    render(<InvitationCard />);

    expect(
      screen.getByText(
        /Con mucha alegría te invito a celebrar mis quince años/i,
      ),
    ).toBeInTheDocument();
  });

  it("muestra la fecha del evento", () => {
    render(<InvitationCard />);

    expect(screen.getByText("Fecha")).toBeInTheDocument();
    expect(screen.getByText(/\d{1,2}\/\d{1,2}\/\d{4}/)).toBeInTheDocument();
  });

  it("muestra el lugar del evento", () => {
    render(<InvitationCard />);

    expect(
      screen.getByText("Salón Jardín Real, Ciudad de México"),
    ).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mariaFernanda } from "@/constants/maria-fernanda-quince.constants";
import { InvitationCard } from "./InvitationCard";

describe("InvitationCard", () => {
  it("muestra el mensaje de la invitación", () => {
    render(<InvitationCard invitation={mariaFernanda} />);

    expect(
      screen.getByText(
        /Con mucha alegría te invito a celebrar mis quince años/i,
      ),
    ).toBeInTheDocument();
  });

  it("muestra la fecha del evento", () => {
    render(<InvitationCard invitation={mariaFernanda} />);

    expect(screen.getByText("Fecha")).toBeInTheDocument();
    expect(screen.getByText(/12\/0?9\/2026/)).toHaveAttribute(
      "datetime",
      "2026-09-12T18:00",
    );
  });

  it("muestra el lugar del evento", () => {
    render(
      <InvitationCard
        invitation={{ ...mariaFernanda, venue: "Casa del Lago" }}
      />,
    );

    expect(screen.getByText("Casa del Lago")).toBeInTheDocument();
  });
});

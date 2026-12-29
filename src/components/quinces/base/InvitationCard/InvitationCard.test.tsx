import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { quince } from "@/constants/quinces-base.constants";
import { InvitationCard } from "./InvitationCard";

describe("InvitationCard", () => {
  it("muestra el mensaje de la invitación", () => {
    render(<InvitationCard invitation={quince} />);

    expect(
      screen.getByText(
        /Quiero celebrar mis quince años con música, baile y las personas que más quiero/i,
      ),
    ).toBeInTheDocument();
  });

  it("muestra la fecha del evento", () => {
    render(<InvitationCard invitation={quince} />);

    expect(screen.getByText("Fecha")).toBeInTheDocument();
    expect(screen.getByText(/18\/0?4\/2027/)).toHaveAttribute(
      "datetime",
      "2027-04-18T18:30",
    );
  });

  it("muestra el lugar del evento", () => {
    render(
      <InvitationCard invitation={{ ...quince, venue: "Casa del Lago" }} />,
    );

    expect(screen.getByText("Casa del Lago")).toBeInTheDocument();
  });
});

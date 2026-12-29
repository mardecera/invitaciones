import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { princessBirthday } from "@/constants/cumpleanos-princesa.constants";
import { PrincessDetails } from "./PrincessDetails";
import { getCalendar } from "./PrincessDetails.helpers";

describe("PrincessDetails", () => {
  it("muestra el mensaje, vestuario, lugar y regalos", () => {
    render(<PrincessDetails birthday={princessBirthday} />);
    expect(screen.getByText(/quiero celebrar mis quince años/i)).toBeVisible();
    expect(screen.getByText("Para Camila y Renata · 2 pases")).toBeVisible();
    expect(screen.getByText(/tonos pastel/i)).toBeVisible();
    expect(
      screen.getByText(/domingo,? 14 de noviembre de 2027/i),
    ).toHaveAttribute("datetime", "2027-11-14T18:30");
    expect(screen.getByText("14")).toHaveClass("border-princess-gold");
    expect(screen.getByText("Salón Crystal Garden")).toBeVisible();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(
      screen
        .getAllByRole("presentation")
        .some((image) => image.getAttribute("src")?.includes("lugar.png")),
    ).toBe(true);
  });

  it("adapta invitados y calendario", () => {
    render(
      <PrincessDetails
        birthday={{
          ...princessBirthday,
          guests: "Eva",
          passes: 1,
          date: "2028-02-29",
        }}
      />,
    );
    expect(screen.getByText("Para Eva · 1 pase")).toBeVisible();
    expect(screen.getByText("29")).toHaveClass("border-princess-gold");
  });

  it("coloca el lunes en la primera columna", () => {
    expect(getCalendar("2027-11-01").firstColumn).toBe(1);
    expect(getCalendar("2028-02-29").days).toHaveLength(29);
  });
});

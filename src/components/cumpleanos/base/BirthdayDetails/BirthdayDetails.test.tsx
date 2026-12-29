import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { birthday } from "@/constants/cumpleanos-base.constants";
import { BirthdayDetails } from "./BirthdayDetails";
import { getCalendar } from "./BirthdayDetails.helpers";

describe("BirthdayDetails", () => {
  it("muestra la dedicatoria, los detalles del evento y los regalos", () => {
    render(<BirthdayDetails birthday={birthday} />);
    expect(screen.getByText(/Quiero empezar/)).toBeVisible();
    expect(screen.getByText("Para Ana y Luis · 2 pases")).toBeVisible();
    expect(
      screen.getByText(/sábado,? 12 de junio de 2027 · 19:00 h/i),
    ).toHaveAttribute("datetime", "2027-06-12T19:00");
    expect(screen.getByText("12")).toHaveClass("bg-birthday-coral");
    expect(screen.getByText("Jardín de las Camelias")).toBeVisible();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("adapta la dedicatoria y el calendario a otra invitación", () => {
    render(
      <BirthdayDetails
        birthday={{ ...birthday, guests: "Eva", passes: 1, date: "2028-02-29" }}
      />,
    );
    expect(screen.getByText("Para Eva · 1 pase")).toBeVisible();
    expect(screen.getByText("29")).toHaveClass("bg-birthday-coral");
    expect(screen.queryByText("30")).not.toBeInTheDocument();
  });

  it("coloca el lunes en la primera columna y contempla meses bisiestos", () => {
    expect(getCalendar("2027-02-01").firstColumn).toBe(1);
    expect(getCalendar("2027-08-01").firstColumn).toBe(7);
    expect(getCalendar("2028-02-29").days).toHaveLength(29);
  });
});

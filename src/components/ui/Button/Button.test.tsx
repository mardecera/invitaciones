import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renderiza el texto del botón", () => {
    render(<Button>Confirmar asistencia</Button>);

    expect(
      screen.getByRole("button", { name: "Confirmar asistencia" }),
    ).toBeInTheDocument();
  });

  it("ejecuta onClick al hacer clic", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Confirmar</Button>);
    await user.click(screen.getByRole("button", { name: "Confirmar" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("aplica la variante ghost", () => {
    render(<Button variant="ghost">Ver detalles</Button>);

    expect(screen.getByRole("button", { name: "Ver detalles" })).toHaveClass(
      "border",
    );
  });

  it("queda deshabilitado cuando disabled es true", () => {
    render(<Button disabled>No disponible</Button>);

    expect(
      screen.getByRole("button", { name: "No disponible" }),
    ).toBeDisabled();
  });

  it("renderiza como elemento hijo cuando asChild es true", () => {
    render(
      <Button asChild>
        <a href="/detalles">Ver detalles</a>
      </Button>,
    );

    const link = screen.getByRole("link", { name: "Ver detalles" });

    expect(link).toHaveAttribute("href", "/detalles");
    expect(link).toHaveClass("rounded-full");
  });
});

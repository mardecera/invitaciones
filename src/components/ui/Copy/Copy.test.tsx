import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Copy } from "./Copy";

describe("Copy", () => {
  it("muestra la url recibida", () => {
    render(<Copy url="https://example.com/invitacion" />);

    expect(
      screen.getByText("https://example.com/invitacion"),
    ).toBeInTheDocument();
  });

  it("copia la url al portapapeles", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);

    vi.stubGlobal("navigator", {
      clipboard: { writeText },
    });

    render(<Copy url="https://example.com/invitacion" />);
    await user.click(screen.getByRole("button", { name: "Copiar" }));

    expect(writeText).toHaveBeenCalledWith("https://example.com/invitacion");
    expect(screen.getByRole("button", { name: "Copiado" })).toBeInTheDocument();

    vi.unstubAllGlobals();
  });
});

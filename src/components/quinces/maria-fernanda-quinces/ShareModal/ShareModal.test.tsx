import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ShareModal } from "./ShareModal";

describe("ShareModal", () => {
  it("muestra título, descripción y url cuando está abierto", () => {
    render(
      <ShareModal
        open
        onClose={vi.fn()}
        url="https://example.com/maria-fernanda-quinces"
      />,
    );

    expect(
      screen.getByRole("dialog", { name: "Compartir invitación" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Copia el enlace para compartirlo en tus redes."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("https://example.com/maria-fernanda-quinces"),
    ).toBeInTheDocument();
  });

  it("no muestra el diálogo cuando está cerrado", () => {
    render(
      <ShareModal
        open={false}
        onClose={vi.fn()}
        url="https://example.com/maria-fernanda-quinces"
      />,
    );

    expect(
      screen.queryByRole("dialog", { name: "Compartir invitación" }),
    ).not.toBeInTheDocument();
  });

  it("ejecuta onClose al pulsar cerrar", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <ShareModal
        open
        onClose={handleClose}
        url="https://example.com/maria-fernanda-quinces"
      />,
    );

    await user.click(screen.getByRole("button", { name: "Cerrar" }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

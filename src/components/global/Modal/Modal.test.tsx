import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("reexporta los compound components de Radix", () => {
    expect(Modal.Root).toBeDefined();
    expect(Modal.Trigger).toBeDefined();
    expect(Modal.Portal).toBeDefined();
    expect(Modal.Overlay).toBeDefined();
    expect(Modal.Content).toBeDefined();
    expect(Modal.Title).toBeDefined();
    expect(Modal.Description).toBeDefined();
    expect(Modal.Close).toBeDefined();
  });

  it("compone un diálogo controlado", async () => {
    const user = userEvent.setup();
    const handleOpenChange = vi.fn();

    render(
      <Modal.Root open onOpenChange={handleOpenChange}>
        <Modal.Portal>
          <Modal.Overlay />
          <Modal.Content>
            <Modal.Title>Título de prueba</Modal.Title>
            <p>Contenido</p>
            <Modal.Close asChild>
              <button type="button">Cerrar</button>
            </Modal.Close>
          </Modal.Content>
        </Modal.Portal>
      </Modal.Root>,
    );

    expect(
      screen.getByRole("dialog", { name: "Título de prueba" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Contenido")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(handleOpenChange).toHaveBeenCalledWith(false);
  });

  it("aplica fade suave en Overlay por defecto", () => {
    render(
      <Modal.Root open>
        <Modal.Portal>
          <Modal.Overlay data-testid="modal-overlay" />
          <Modal.Content>
            <Modal.Title>Con overlay</Modal.Title>
          </Modal.Content>
        </Modal.Portal>
      </Modal.Root>,
    );

    expect(screen.getByTestId("modal-overlay")).toHaveClass("animation-fade");
  });

  it("aplica la animación en Content", () => {
    render(
      <Modal.Root open>
        <Modal.Portal>
          <Modal.Overlay />
          <Modal.Content animation="pop">
            <Modal.Title>Con animación</Modal.Title>
          </Modal.Content>
        </Modal.Portal>
      </Modal.Root>,
    );

    expect(screen.getByRole("dialog")).toHaveClass("animation-pop");
  });

  it("usa in-out por defecto en Content", () => {
    render(
      <Modal.Root open>
        <Modal.Portal>
          <Modal.Overlay />
          <Modal.Content>
            <Modal.Title>Por defecto</Modal.Title>
          </Modal.Content>
        </Modal.Portal>
      </Modal.Root>,
    );

    expect(screen.getByRole("dialog")).toHaveClass("animation-in-out");
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ShareButton } from "./ShareButton";
import type { ShareButtonModalProps } from "./ShareButton.types";

const TestModal = ({ open, onClose, url }: ShareButtonModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div role="dialog" aria-label="Compartir invitación">
      <p>{url}</p>
      <button type="button" onClick={onClose}>
        Cerrar
      </button>
    </div>
  );
};

describe("ShareButton", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  it("renderiza el botón de compartir", () => {
    render(<ShareButton url="https://example.com/invitacion" />);

    expect(
      screen.getByRole("button", { name: "Compartir invitación" }),
    ).toBeInTheDocument();
    expect(
      screen
        .getByRole("button", { name: "Compartir invitación" })
        .querySelector("svg"),
    ).toBeInTheDocument();
  });

  it("abre el modal inyectado en desktop", async () => {
    const user = userEvent.setup();

    vi.stubGlobal("navigator", {
      share: vi.fn(),
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    });
    Object.defineProperty(window, "isSecureContext", {
      configurable: true,
      value: true,
    });

    render(
      <ShareButton url="https://example.com/invitacion" modal={TestModal} />,
    );
    await user.click(
      screen.getByRole("button", { name: "Compartir invitación" }),
    );

    expect(
      screen.getByRole("dialog", { name: "Compartir invitación" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("https://example.com/invitacion"),
    ).toBeInTheDocument();
  });

  it("usa Web Share API en mobile", async () => {
    const user = userEvent.setup();
    const share = vi.fn().mockResolvedValue(undefined);

    vi.stubGlobal("navigator", {
      share,
      canShare: vi.fn().mockReturnValue(true),
      userAgent: "Mozilla/5.0 (Linux; Android 14) Mobile Safari/537.36",
    });
    Object.defineProperty(window, "isSecureContext", {
      configurable: true,
      value: true,
    });

    render(
      <ShareButton
        url="https://example.com/invitacion"
        title="Mis quince años"
        text="Te invito a celebrar"
        modal={TestModal}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "Compartir invitación" }),
    );

    expect(share).toHaveBeenCalledWith({
      url: "https://example.com/invitacion",
      title: "Mis quince años",
      text: "Te invito a celebrar",
    });
    expect(
      screen.queryByRole("dialog", { name: "Compartir invitación" }),
    ).not.toBeInTheDocument();
  });

  it("cierra el modal al pulsar cerrar", async () => {
    const user = userEvent.setup();

    vi.stubGlobal("navigator", {
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    });
    Object.defineProperty(window, "isSecureContext", {
      configurable: true,
      value: true,
    });

    render(
      <ShareButton url="https://example.com/invitacion" modal={TestModal} />,
    );
    await user.click(
      screen.getByRole("button", { name: "Compartir invitación" }),
    );
    await user.click(screen.getByRole("button", { name: "Cerrar" }));

    expect(
      screen.queryByRole("dialog", { name: "Compartir invitación" }),
    ).not.toBeInTheDocument();
  });
});

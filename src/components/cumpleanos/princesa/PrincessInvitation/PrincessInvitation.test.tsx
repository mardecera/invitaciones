import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PrincessInvitation } from "./PrincessInvitation";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const renderInvitation = () => {
  render(
    <PrincessInvitation title="Isabella cumple 15" guests="Camila">
      <p>Nos vemos en gala</p>
    </PrincessInvitation>,
  );
  return screen.getByRole("button", {
    name: "Abrir la invitación de gala: Isabella cumple 15",
  });
};

describe("PrincessInvitation", () => {
  it("muestra la invitación cerrada y el medallón de apertura", () => {
    const cover = renderInvitation();
    expect(within(cover).getByText("Para Camila")).toBeVisible();
    expect(screen.getByText("Toca el medallón para abrir")).toBeVisible();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });

  it("abre la carta, enfoca el título y no vuelve a mostrar el cierre", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    const cover = renderInvitation();
    await user.click(cover);
    expect(
      screen.getByRole("heading", { name: "Isabella cumple 15" }),
    ).toHaveFocus();
    expect(screen.getByText("Nos vemos en gala")).toBeVisible();
    expect(cover).not.toBeInTheDocument();
  });

  it.each(["{Enter}", " "])(
    "abre con %s sin animación si se prefiere movimiento reducido",
    async (key) => {
      const user = userEvent.setup();
      vi.stubGlobal("matchMedia", () => ({ matches: true }));
      const cover = renderInvitation();
      await user.tab();
      expect(cover).toHaveFocus();
      await user.keyboard(key);
      expect(screen.getByRole("article")).toBeVisible();
    },
  );

  it("conserva el primer toque y solo abre la invitación una vez", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const cover = renderInvitation();
    await user.dblClick(cover);
    expect(cover).toHaveAttribute("aria-disabled", "true");
    await vi.advanceTimersByTimeAsync(1500);
    await waitFor(() =>
      expect(screen.getByRole("heading", { level: 1 })).toHaveFocus(),
    );
    expect(cover).not.toBeInTheDocument();
  });
});

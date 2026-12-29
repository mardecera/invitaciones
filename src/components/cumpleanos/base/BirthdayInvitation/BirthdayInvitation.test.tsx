import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Texture } from "three";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BirthdayInvitation } from "./BirthdayInvitation";
import { createOpeningTimeline } from "./BirthdayInvitation.helpers";
import { createCoverScene } from "./BirthdayInvitation.scene";
import { createWaxSeal } from "./BirthdayInvitation.wax";

vi.mock("./BirthdayInvitation.scene", () => ({ createCoverScene: vi.fn() }));

const decode = HTMLImageElement.prototype.decode;

afterEach(() => {
  HTMLImageElement.prototype.decode = decode;
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const renderInvitation = () => {
  render(
    <BirthdayInvitation title="Lucía cumple 25" guests="Carlos">
      <p>Nos vemos en el jardín</p>
    </BirthdayInvitation>,
  );
  return screen.getByRole("button", {
    name: "Romper el sello de cera y abrir el sobre: Lucía cumple 25",
  });
};

describe("BirthdayInvitation", () => {
  it("comprime el sello, separa la cera y levanta la solapa antes de extraer la carta", () => {
    const { timeline, envelope } = createOpeningTimeline();
    const texture = new Texture();
    const wax = createWaxSeal(texture, timeline);
    const [right, , , left] = wax.seal.children;
    const distance = right.position.distanceTo(left.position);
    const scale = wax.seal.scale.x;

    try {
      timeline.seek("crack");
      expect(wax.seal.scale.x).toBeLessThan(scale);
      timeline.seek("release");
      expect(right.position.distanceTo(left.position)).toBeGreaterThan(
        distance,
      );
      expect(envelope.fold).toBe(0);
      timeline.seek("flap");
      expect(right.rotation.z).toBeLessThan(0);
      expect(right.position.y).not.toBe(left.position.y);
      expect(envelope.lift).toBe(0);
      timeline.seek("letter");
      expect(envelope.fold).toBe(1);
      expect(envelope.lift).toBe(0);
      timeline.progress(1);
      expect(envelope).toMatchObject({ lift: 1, drop: 1, fade: 1 });
    } finally {
      timeline.kill();
      wax.dispose();
      texture.dispose();
    }
  });

  it("permite abrir sin WebGL y enfoca el título interior", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("WebGL2RenderingContext", undefined);
    const cover = renderInvitation();
    expect(within(cover).getByText("Para Carlos")).toBeVisible();
    expect(screen.getByText("Toca el sello para abrir")).toBeVisible();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    await user.click(cover);
    expect(
      screen.getByRole("heading", { name: "Lucía cumple 25" }),
    ).toHaveFocus();
    expect(screen.getByText("Nos vemos en el jardín")).toBeVisible();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(createCoverScene).not.toHaveBeenCalled();
  });

  it.each(["{Enter}", " "])(
    "abre con %s sin animación si se prefiere movimiento reducido",
    async (key) => {
      const user = userEvent.setup();
      vi.stubGlobal("WebGL2RenderingContext", class {});
      vi.stubGlobal("matchMedia", () => ({ matches: true }));
      const cover = renderInvitation();
      await user.tab();
      expect(cover).toHaveFocus();
      await user.keyboard(key);
      expect(screen.getByRole("article")).toBeVisible();
      expect(createCoverScene).not.toHaveBeenCalled();
    },
  );

  it("conserva el primer toque durante la carga y solo abre el sobre una vez", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("WebGL2RenderingContext", class {});
    vi.stubGlobal("matchMedia", () => new EventTarget());
    const image = Promise.withResolvers<void>();
    HTMLImageElement.prototype.decode = vi.fn().mockReturnValue(image.promise);
    const open = vi.fn<(done: () => void) => void>();
    const dispose = vi.fn();
    vi.mocked(createCoverScene).mockReturnValue({ open, dispose });
    const cover = renderInvitation();
    await user.dblClick(within(cover).getByAltText(""));
    expect(open).not.toHaveBeenCalled();
    image.resolve();
    await waitFor(() => expect(open).toHaveBeenCalledOnce());
    expect(cover).toHaveAttribute("aria-disabled", "true");
    act(() => open.mock.calls[0][0]());
    expect(cover).not.toBeInTheDocument();
    expect(dispose).toHaveBeenCalledOnce();
    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
  });

  it("no crea una escena si se abandona la página durante la carga", async () => {
    vi.stubGlobal("WebGL2RenderingContext", class {});
    vi.stubGlobal("matchMedia", () => new EventTarget());
    const image = Promise.withResolvers<void>();
    HTMLImageElement.prototype.decode = vi.fn().mockReturnValue(image.promise);
    const { unmount } = render(
      <BirthdayInvitation title="Lucía cumple 25" guests="Carlos">
        Mensaje
      </BirthdayInvitation>,
    );
    unmount();
    await act(async () => image.resolve());
    expect(createCoverScene).not.toHaveBeenCalled();
  });
});

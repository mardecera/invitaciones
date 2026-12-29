import { useEffect, useRef, useState } from "react";
import type { CoverScene } from "./BirthdayInvitation.types";

export const useBirthdayEnvelope = () => {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const seal = useRef<HTMLImageElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const play = useRef<(() => void) | null>(null);
  const isOpen = phase === "open";

  useEffect(() => {
    if (isOpen) {
      heading.current?.focus({ preventScroll: true });
      return;
    }

    const container = stage.current;
    const surface = canvas.current;
    const image = seal.current;
    if (!container || !surface || !image || !window.WebGL2RenderingContext)
      return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let cancelled = false;
    let scene: CoverScene | undefined;
    const release = () => {
      cancelled = true;
      play.current = null;
      scene?.dispose();
      scene = undefined;
    };
    const fallback = () => {
      if (cancelled) return;
      release();
      surface.hidden = true;
      setPhase((current) => (current === "opening" ? "open" : current));
    };

    const loadScene = async () => {
      const [{ createCoverScene }] = await Promise.all([
        import("./BirthdayInvitation.scene"),
        image.decode(),
      ]);
      if (!cancelled) scene = createCoverScene(surface, image, container.style);
    };
    const ready = loadScene().catch(fallback);

    // Conservar el primer toque aunque la escena todavía se esté cargando.
    play.current = () => {
      void ready
        .then(() => scene?.open(() => setPhase("open")))
        .catch(fallback);
    };
    reduced.addEventListener("change", fallback);
    surface.addEventListener("webglcontextlost", fallback);
    return () => {
      reduced.removeEventListener("change", fallback);
      surface.removeEventListener("webglcontextlost", fallback);
      release();
    };
  }, [isOpen]);

  const open = () => {
    if (phase !== "closed") return;
    if (!play.current) {
      setPhase("open");
      return;
    }
    setPhase("opening");
    play.current();
  };

  return { phase, stage, canvas, seal, heading, open };
};

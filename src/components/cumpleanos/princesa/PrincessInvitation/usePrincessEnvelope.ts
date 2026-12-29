import { useEffect, useRef, useState } from "react";
import { PRINCESS_OPENING_MS } from "./PrincessInvitation.constants";

export const usePrincessEnvelope = () => {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (phase === "open") heading.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  const open = () => {
    if (phase !== "closed") return;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("open");
      return;
    }
    setPhase("opening");
    timer.current = window.setTimeout(
      () => setPhase("open"),
      PRINCESS_OPENING_MS,
    );
  };

  return { phase, heading, open };
};

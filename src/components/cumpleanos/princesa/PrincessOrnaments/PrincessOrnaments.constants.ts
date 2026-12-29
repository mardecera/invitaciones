import type { PrincessOrnamentKind } from "./PrincessOrnaments.types";

export const princessOrnaments = {
  crown: {
    src: "/cumpleanos/princesa/corona.png",
    width: 394,
    height: 420,
  },
  divider: {
    src: "/cumpleanos/princesa/divisor.png",
    width: 775,
    height: 178,
  },
  gala: {
    src: "/cumpleanos/princesa/gala.png",
    width: 515,
    height: 680,
  },
  venue: {
    src: "/cumpleanos/princesa/lugar.png",
    width: 1100,
    height: 756,
  },
  gown: {
    src: "/cumpleanos/princesa/vestido.png",
    width: 402,
    height: 520,
  },
  roses: {
    src: "/cumpleanos/princesa/rosas.png",
    width: 640,
    height: 531,
  },
  corner: {
    src: "/cumpleanos/princesa/esquina.png",
    width: 255,
    height: 265,
  },
} as const satisfies Record<
  PrincessOrnamentKind,
  { src: string; width: number; height: number }
>;

import { cva } from "class-variance-authority";

export const modalOverlayVariants = cva("animation-fade");

export const modalContentVariants = cva(
  "fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 focus:outline-none",
  {
    variants: {
      animation: {
        "in-out": "animation-in-out",
        pop: "animation-pop",
      },
    },
    defaultVariants: {
      animation: "in-out",
    },
  },
);

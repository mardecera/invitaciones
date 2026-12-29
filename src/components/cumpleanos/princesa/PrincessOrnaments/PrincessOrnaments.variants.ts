import { cva } from "class-variance-authority";

export const princessOrnamentVariants = cva("mx-auto h-auto", {
  variants: {
    kind: {
      crown: "w-20",
      divider: "my-3 w-full max-w-80",
      gala: "mt-5 w-44",
      venue: "mt-4 w-full max-w-90",
      gown: "mt-4 w-36",
      roses: "mt-4 w-40",
      corner: "w-full",
    },
  },
  defaultVariants: {
    kind: "divider",
  },
});

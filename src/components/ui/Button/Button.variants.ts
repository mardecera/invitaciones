import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-base-accent text-base-inverse hover:opacity-90 focus-visible:ring-base-text",
        ghost:
          "border border-base-border bg-transparent text-base-text hover:bg-base-gray-100 focus-visible:ring-base-border",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

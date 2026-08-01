import type { ButtonVariant } from "./Button.types";

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-invitation-accent text-white hover:opacity-90 focus-visible:ring-invitation-text",
  ghost:
    "border border-invitation-accent bg-transparent text-invitation-text hover:bg-invitation-surface focus-visible:ring-invitation-accent",
};

export const BUTTON_BASE_CLASSES =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

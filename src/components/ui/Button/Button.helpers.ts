import { cn } from "@/libs/cn";
import { BUTTON_BASE_CLASSES, BUTTON_VARIANTS } from "./Button.constants";
import type { ButtonProps } from "./Button.types";

export const getButtonClassName = (
  variant: ButtonProps["variant"],
  className?: string,
) => {
  return cn(
    BUTTON_BASE_CLASSES,
    BUTTON_VARIANTS[variant ?? "primary"],
    className,
  );
};

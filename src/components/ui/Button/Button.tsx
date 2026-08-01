"use client";

import { getButtonClassName } from "./Button.helpers";
import type { ButtonProps } from "./Button.types";

export const Button = ({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={getButtonClassName(variant, className)}
      {...props}
    />
  );
};

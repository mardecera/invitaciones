import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/libs/cn";
import type { ButtonProps } from "./Button.types";
import { buttonVariants } from "./Button.variants";

export const Button = ({
  className,
  variant,
  type = "button",
  asChild = false,
  ...props
}: ButtonProps) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
};

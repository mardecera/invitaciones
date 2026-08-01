import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/libs/cn";
import type { ModalContentProps, ModalOverlayProps } from "./Modal.types";
import { modalContentVariants, modalOverlayVariants } from "./Modal.variants";

const ModalOverlay = ({ className, ref, ...props }: ModalOverlayProps) => {
  return (
    <Dialog.Overlay
      ref={ref}
      className={cn(modalOverlayVariants(), className)}
      {...props}
    />
  );
};

ModalOverlay.displayName = "ModalOverlay";

const ModalContent = ({
  animation = "in-out",
  className,
  ref,
  ...props
}: ModalContentProps) => {
  return (
    <Dialog.Content
      ref={ref}
      className={cn(modalContentVariants({ animation }), className)}
      {...props}
    />
  );
};

ModalContent.displayName = "ModalContent";

/**
 * Interfaz intermedia sobre Radix Dialog.
 * Si se cambia de librería, adaptar solo este módulo.
 */
export const Modal = Object.assign({}, Dialog, {
  Overlay: ModalOverlay,
  Content: ModalContent,
});

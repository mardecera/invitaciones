import type * as Dialog from "@radix-ui/react-dialog";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import type {
  modalContentVariants,
  modalOverlayVariants,
} from "./Modal.variants";

export type ModalAnimation = NonNullable<
  VariantProps<typeof modalContentVariants>["animation"]
>;

export type ModalRootProps = ComponentProps<typeof Dialog.Root>;
export type ModalTriggerProps = ComponentProps<typeof Dialog.Trigger>;
export type ModalPortalProps = ComponentProps<typeof Dialog.Portal>;
export type ModalOverlayProps = ComponentProps<typeof Dialog.Overlay> &
  VariantProps<typeof modalOverlayVariants>;
export type ModalContentProps = ComponentProps<typeof Dialog.Content> &
  VariantProps<typeof modalContentVariants>;
export type ModalTitleProps = ComponentProps<typeof Dialog.Title>;
export type ModalDescriptionProps = ComponentProps<typeof Dialog.Description>;
export type ModalCloseProps = ComponentProps<typeof Dialog.Close>;

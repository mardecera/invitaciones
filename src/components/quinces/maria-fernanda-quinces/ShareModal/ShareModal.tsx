"use client";

import { Modal } from "@/components/global/Modal/Modal";
import { Copy } from "@/components/ui/Copy/Copy";
import {
  SHARE_MODAL_CLOSE_LABEL,
  SHARE_MODAL_DESCRIPTION,
  SHARE_MODAL_TITLE,
} from "./ShareModal.constants";
import { handleShareModalOpenChange } from "./ShareModal.helpers";
import type { ShareModalProps } from "./ShareModal.types";

export const ShareModal = ({ open, onClose, url }: ShareModalProps) => {
  return (
    <Modal.Root
      open={open}
      onOpenChange={(nextOpen) => handleShareModalOpenChange(nextOpen, onClose)}
    >
      <Modal.Portal>
        <Modal.Overlay className="fixed inset-0 z-50 bg-invitation-text/40" />
        <Modal.Content
          animation="pop"
          className="w-[calc(100%-2rem)] max-w-md rounded-3xl border border-invitation-accent/30 bg-invitation-surface p-6 shadow-lg"
        >
          <Modal.Title className="pr-10 text-lg font-semibold text-invitation-text">
            {SHARE_MODAL_TITLE}
          </Modal.Title>
          <Modal.Description className="mt-1 text-sm text-invitation-muted">
            {SHARE_MODAL_DESCRIPTION}
          </Modal.Description>
          <div className="mt-4">
            <Copy url={url} />
          </div>
          <Modal.Close asChild>
            <button
              type="button"
              aria-label={SHARE_MODAL_CLOSE_LABEL}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-invitation-muted transition hover:bg-invitation-accent/20 hover:text-invitation-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invitation-accent"
            >
              ×
            </button>
          </Modal.Close>
        </Modal.Content>
      </Modal.Portal>
    </Modal.Root>
  );
};

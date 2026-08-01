"use client";

import { useState } from "react";
import ShareIcon from "@/assets/svgs/share.svg";
import { cn } from "@/libs/cn";
import { SHARE_BUTTON_ARIA_LABEL } from "./ShareButton.constants";
import {
  isShareCancelled,
  resolveShareUrl,
  shareWithWebApi,
  shouldUseWebShare,
} from "./ShareButton.helpers";
import type { ShareButtonProps } from "./ShareButton.types";

export const ShareButton = ({
  url,
  title,
  text,
  className,
  modal: ModalComponent,
}: ShareButtonProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalUrl, setModalUrl] = useState(url);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleShareClick = async () => {
    const shareUrl = resolveShareUrl(url);

    if (shouldUseWebShare()) {
      try {
        await shareWithWebApi({ url: shareUrl, title, text });
        return;
      } catch (error) {
        if (isShareCancelled(error)) {
          return;
        }
      }
    }

    if (ModalComponent) {
      setModalUrl(shareUrl);
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label={SHARE_BUTTON_ARIA_LABEL}
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-full border border-base-border bg-base-surface text-base-text transition hover:bg-base-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-base-border focus-visible:ring-offset-2",
          className,
        )}
        onClick={handleShareClick}
      >
        <ShareIcon className="h-5 w-5" aria-hidden focusable="false" />
      </button>

      {ModalComponent ? (
        <ModalComponent
          open={isModalOpen}
          onClose={closeModal}
          url={modalUrl}
        />
      ) : null}
    </>
  );
};

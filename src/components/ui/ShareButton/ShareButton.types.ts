import type { ComponentType } from "react";

export type ShareButtonModalProps = {
  open: boolean;
  onClose: () => void;
  url: string;
};

export type ShareButtonProps = {
  url: string;
  title?: string;
  text?: string;
  className?: string;
  modal?: ComponentType<ShareButtonModalProps>;
};

export type ShareContent = {
  url: string;
  title?: string;
  text?: string;
};

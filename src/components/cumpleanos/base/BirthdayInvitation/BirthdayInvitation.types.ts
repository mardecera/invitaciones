import type { ReactNode } from "react";

export type BirthdayInvitationProps = {
  title: string;
  guests: string;
  children: ReactNode;
  footer?: ReactNode;
};

export type CoverScene = {
  open: (onComplete: () => void) => void;
  dispose: () => void;
};

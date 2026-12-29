import type { ReactNode } from "react";

export type PrincessInvitationProps = {
  title: string;
  guests: string;
  children: ReactNode;
  footer?: ReactNode;
};

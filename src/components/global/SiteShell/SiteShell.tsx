import { SiteHeader } from "@/components/global/SiteHeader/SiteHeader";
import type { SiteShellProps } from "./SiteShell.types";

export const SiteShell = ({ children }: SiteShellProps) => (
  <div className="min-h-dvh bg-site-bg text-site-text">
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-6 py-10 sm:px-8 sm:py-14">
      <SiteHeader />
      <main className="flex flex-1 flex-col pt-10 sm:pt-14">{children}</main>
    </div>
  </div>
);

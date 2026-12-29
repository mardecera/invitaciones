import type { ReactNode } from "react";
import { SiteShell } from "@/components/global/SiteShell/SiteShell";
import { siteFont } from "@/libs/site-font";

const SitioLayout = ({ children }: { children: ReactNode }) => (
  <div className={`${siteFont.variable} ${siteFont.className} font-site`}>
    <SiteShell>{children}</SiteShell>
  </div>
);

export default SitioLayout;

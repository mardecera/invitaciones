import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invitaciones",
  description: "Invitaciones digitales para eventos especiales",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
};

export default RootLayout;

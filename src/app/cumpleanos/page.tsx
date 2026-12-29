import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { birthdayCatalog } from "@/constants/catalogo.constants";

export const metadata: Metadata = { title: birthdayCatalog.title };

const BirthdayCatalogPage = () => (
  <main className="birthday-table flex min-h-dvh flex-col items-center justify-center gap-6 px-5 py-10 text-center text-birthday-ink">
    <h1 className="text-balance text-4xl italic tracking-tight sm:text-5xl">
      {birthdayCatalog.title}
    </h1>
    <nav
      aria-label={birthdayCatalog.title}
      className="grid w-full max-w-72 gap-3"
    >
      {birthdayCatalog.models.map(({ label, href }) => (
        <Button
          key={href}
          asChild
          className="justify-between bg-birthday-coral text-base text-birthday-paper focus-visible:ring-birthday-coral"
        >
          <Link href={href} prefetch={false}>
            {label} <span aria-hidden="true">→</span>
          </Link>
        </Button>
      ))}
    </nav>
    <Link href="/" className="text-sm hover:underline">
      <span aria-hidden="true">←</span> Volver al inicio
    </Link>
  </main>
);

export default BirthdayCatalogPage;

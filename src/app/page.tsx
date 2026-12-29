import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { publicCatalogs } from "@/constants/catalogo.constants";

const HomePage = () => (
  <main className="birthday-table grid min-h-dvh place-items-center p-5 text-center text-birthday-ink">
    <div className="w-full max-w-md rounded-t-full rounded-b-2xl bg-birthday-paper px-6 py-14 shadow-birthday outline outline-birthday-gold/60 -outline-offset-3">
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-5 text-2xl text-birthday-gold"
      >
        ✦
        <Image
          src="/cumpleanos/pastel.png"
          alt=""
          width={132}
          height={145}
          preload
        />
        ✦
      </div>
      <h1 className="mt-5 text-[clamp(2.5rem,10vw,3.75rem)] italic tracking-tight">
        Invitaciones
      </h1>
      <p className="mt-2 mb-8">¿Qué vamos a celebrar?</p>
      <nav
        aria-label="Celebraciones"
        className="grid justify-items-center gap-3"
      >
        {publicCatalogs.map(({ label, href }) => (
          <Button
            key={href}
            asChild
            className="gap-6 bg-birthday-coral text-base text-birthday-paper focus-visible:ring-birthday-coral"
          >
            <Link href={href}>
              {label} <span aria-hidden="true">→</span>
            </Link>
          </Button>
        ))}
      </nav>
    </div>
  </main>
);

export default HomePage;

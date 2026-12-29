import type { Metadata } from "next";
import Link from "next/link";
import { PrincessDetails } from "@/components/cumpleanos/princesa/PrincessDetails/PrincessDetails";
import { PrincessInvitation } from "@/components/cumpleanos/princesa/PrincessInvitation/PrincessInvitation";
import { birthdayCatalog } from "@/constants/catalogo.constants";
import { princessBirthday } from "@/constants/cumpleanos-princesa.constants";

const title = `${princessBirthday.name} cumple ${princessBirthday.age}`;

export const metadata: Metadata = {
  title: `${title} · Invitación princesa`,
};

const PrincessBirthdayPage = () => (
  <main className="princess-table flex min-h-dvh flex-col items-center justify-center px-4 py-8 text-center text-princess-paper">
    <PrincessInvitation
      title={title}
      guests={princessBirthday.guests}
      footer={
        <Link
          href={birthdayCatalog.href}
          className="mt-8 text-princess-gold hover:underline"
        >
          <span aria-hidden="true">←</span> Volver a los modelos
        </Link>
      }
    >
      <PrincessDetails birthday={princessBirthday} />
    </PrincessInvitation>
  </main>
);

export default PrincessBirthdayPage;

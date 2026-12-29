import type { Metadata } from "next";
import Link from "next/link";
import { BirthdayDetails } from "@/components/cumpleanos/base/BirthdayDetails/BirthdayDetails";
import { BirthdayInvitation } from "@/components/cumpleanos/base/BirthdayInvitation/BirthdayInvitation";
import { birthdayCatalog } from "@/constants/catalogo.constants";
import { birthday } from "@/constants/cumpleanos-base.constants";

const title = `${birthday.name} cumple ${birthday.age}`;

export const metadata: Metadata = {
  title: `${title} · Invitación de cumpleaños`,
};

const BirthdayBasePage = () => (
  <main className="birthday-table flex min-h-dvh flex-col items-center justify-center overflow-clip px-4 py-8 text-center text-birthday-ink">
    <BirthdayInvitation
      title={title}
      guests={birthday.guests}
      footer={
        <Link href={birthdayCatalog.href} className="mt-8 hover:underline">
          <span aria-hidden="true">←</span> Volver a los modelos
        </Link>
      }
    >
      <BirthdayDetails birthday={birthday} />
    </BirthdayInvitation>
  </main>
);

export default BirthdayBasePage;

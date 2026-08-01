import type { Metadata } from "next";
import { InvitationCard } from "@/components/quinces/components/InvitationCard/InvitationCard";
import { InvitationHero } from "@/components/quinces/components/InvitationHero/InvitationHero";
import { MARIA_FERNANDA_QUINCE } from "@/components/quinces/constants/quinces.constants";
import { Button } from "@/components/ui/Button/Button";

export const metadata: Metadata = {
  title: "María Fernanda — Mis quince años",
  description: "Invitación digital para los quince años de María Fernanda",
};

const MariaFernandaQuincePage = () => {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <InvitationHero nombre={MARIA_FERNANDA_QUINCE.nombre} />
      <InvitationCard invitacion={MARIA_FERNANDA_QUINCE} />
      <div className="flex justify-center">
        <Button type="button">Confirmar asistencia</Button>
      </div>
    </main>
  );
};

export default MariaFernandaQuincePage;

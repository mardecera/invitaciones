import type { Metadata } from "next";
import { InvitationCard } from "@/components/quinces/maria-fernanda-quinces/InvitationCard/InvitationCard";
import { InvitationHero } from "@/components/quinces/maria-fernanda-quinces/InvitationHero/InvitationHero";
import { ShareModal } from "@/components/quinces/maria-fernanda-quinces/ShareModal/ShareModal";
import { Button } from "@/components/ui/Button/Button";
import { ShareButton } from "@/components/ui/ShareButton/ShareButton";
import { mariaFernanda } from "@/constants/maria-fernanda-quince.constants";

const title = `${mariaFernanda.name} — Mis quince años`;

export const metadata: Metadata = {
  title,
  description: `Invitación digital para los quince años de ${mariaFernanda.name}`,
};

const Page = () => {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <InvitationHero name={mariaFernanda.name} />
      <InvitationCard invitation={mariaFernanda} />
      <div className="flex items-center justify-center gap-3">
        <Button
          type="button"
          className="bg-invitation-accent text-base-white hover:opacity-90 focus-visible:ring-invitation-text"
        >
          Confirmar asistencia
        </Button>
        <ShareButton
          url="/maria-fernanda-quinces"
          title={title}
          text="Te invito a celebrar mis quince años."
          modal={ShareModal}
        />
      </div>
    </main>
  );
};

export default Page;

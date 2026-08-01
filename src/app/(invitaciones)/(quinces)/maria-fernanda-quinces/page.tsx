import type { Metadata } from "next";
import { InvitationCard } from "@/components/quinces/maria-fernanda-quinces/InvitationCard/InvitationCard";
import { InvitationHero } from "@/components/quinces/maria-fernanda-quinces/InvitationHero/InvitationHero";
import { ShareModal } from "@/components/quinces/maria-fernanda-quinces/ShareModal/ShareModal";
import { Button } from "@/components/ui/Button/Button";
import { ShareButton } from "@/components/ui/ShareButton/ShareButton";

export const metadata: Metadata = {
  title: "María Fernanda — Mis quince años",
  description: "Invitación digital para los quince años de María Fernanda",
};

const Page = () => {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <InvitationHero />
      <InvitationCard />
      <div className="flex items-center justify-center gap-3">
        <Button
          type="button"
          className="bg-invitation-accent text-white hover:opacity-90 focus-visible:ring-invitation-text"
        >
          Confirmar asistencia
        </Button>
        <ShareButton
          url="/maria-fernanda-quinces"
          title="María Fernanda — Mis quince años"
          text="Te invito a celebrar mis quince años."
          modal={ShareModal}
        />
      </div>
    </main>
  );
};

export default Page;

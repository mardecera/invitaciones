import type { Metadata } from "next";
import Link from "next/link";
import { InvitationCard } from "@/components/quinces/base/InvitationCard/InvitationCard";
import { InvitationHero } from "@/components/quinces/base/InvitationHero/InvitationHero";
import { ShareModal } from "@/components/quinces/base/ShareModal/ShareModal";
import { Button } from "@/components/ui/Button/Button";
import { ShareButton } from "@/components/ui/ShareButton/ShareButton";
import { quinceCatalog } from "@/constants/catalogo.constants";
import { quince } from "@/constants/quinces-base.constants";

const title = `${quince.name} — Mis quince años`;

export const metadata: Metadata = {
  title,
  description: `Invitación digital para los quince años de ${quince.name}`,
};

const QuinceBasePage = () => {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <InvitationHero name={quince.name} />
      <InvitationCard invitation={quince} />
      <div className="flex items-center justify-center gap-3">
        <Button
          type="button"
          className="bg-invitation-accent text-base-white hover:opacity-90 focus-visible:ring-invitation-text"
        >
          Confirmar asistencia
        </Button>
        <ShareButton
          url="/quinces/base"
          title={title}
          text="Te invito a celebrar mis quince años."
          modal={ShareModal}
        />
      </div>
      <Link
        href={quinceCatalog.href}
        className="text-center text-sm text-invitation-muted hover:underline"
      >
        <span aria-hidden="true">←</span> Volver a los modelos
      </Link>
    </main>
  );
};

export default QuinceBasePage;

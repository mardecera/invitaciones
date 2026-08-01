import { cn } from "@/libs/cn";
import {
  INVITATION_CARD_CLASSES,
  INVITATION_CARD_DETAIL_CLASSES,
  INVITATION_CARD_MESSAGE_CLASSES,
  INVITATION_CARD_TITLE_CLASSES,
} from "./InvitationCard.constants";
import { getInvitationDetails } from "./InvitationCard.helpers";
import type { InvitationCardProps } from "./InvitationCard.types";

export const InvitationCard = ({ invitacion }: InvitationCardProps) => {
  const { fecha, lugar } = getInvitationDetails(invitacion);

  return (
    <article className={cn(INVITATION_CARD_CLASSES)}>
      <h2 className={INVITATION_CARD_TITLE_CLASSES}>
        Celebremos juntos mis quince años
      </h2>
      <p className={INVITATION_CARD_MESSAGE_CLASSES}>{invitacion.mensaje}</p>
      <dl className={INVITATION_CARD_DETAIL_CLASSES}>
        <div>
          <dt className="font-medium">Fecha</dt>
          <dd className="capitalize">{fecha}</dd>
        </div>
        <div>
          <dt className="font-medium">Lugar</dt>
          <dd>{lugar}</dd>
        </div>
      </dl>
    </article>
  );
};

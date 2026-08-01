import type { InvitacionMetadata } from "@/types/invitacion.types";
import { formatInvitationDate } from "@/utils/date.utils";

export const getInvitationDetails = (invitacion: InvitacionMetadata) => {
  return {
    fecha: formatInvitationDate(invitacion.fecha),
    lugar: invitacion.lugar,
  };
};

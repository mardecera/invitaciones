import type { InvitationData } from "@/types/invitacion.types";
import { formatInvitationDate, parseInvitationDate } from "@/utils/date.utils";

export const getCalendar = (date: InvitationData["date"]) => {
  const event = parseInvitationDate(date);
  const year = event.getFullYear();
  const month = event.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const length = new Date(year, month + 1, 0).getDate();

  return {
    label: formatInvitationDate(event),
    selectedDay: event.getDate(),
    firstColumn: ((firstWeekday + 6) % 7) + 1,
    days: Array.from({ length }, (_, index) => index + 1),
  };
};

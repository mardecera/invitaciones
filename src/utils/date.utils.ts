import type { InvitationData } from "@/types/invitacion.types";

// Interpretar el día en hora local: `new Date("AAAA-MM-DD")` usa medianoche UTC.
export const parseInvitationDate = (date: InvitationData["date"]) =>
  new Date(`${date}T12:00:00`);

export const formatInvitationDate = (
  date: Date,
  format: "long" | "numeric" = "long",
) =>
  new Intl.DateTimeFormat("es-MX", {
    weekday: format === "long" ? "long" : undefined,
    day: "numeric",
    month: format,
    year: "numeric",
  }).format(date);

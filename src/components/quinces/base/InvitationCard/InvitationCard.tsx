import { formatInvitationDate, parseInvitationDate } from "@/utils/date.utils";
import type { InvitationCardProps } from "./InvitationCard.types";

export const InvitationCard = ({ invitation }: InvitationCardProps) => {
  const { date, time, venue, message } = invitation;
  return (
    <article className="rounded-3xl border border-invitation-accent/30 bg-invitation-surface p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-invitation-text">
        Celebremos juntos mis quince años
      </h2>
      <p className="mt-4 text-base leading-relaxed text-invitation-muted">
        {message}
      </p>
      <dl className="mt-6 space-y-2 text-sm text-invitation-text">
        <div>
          <dt className="font-medium">Fecha</dt>
          <dd>
            <time dateTime={`${date}T${time}`}>
              {formatInvitationDate(parseInvitationDate(date), "numeric")}
            </time>
          </dd>
        </div>
        <div>
          <dt className="font-medium">Lugar</dt>
          <dd>{venue}</dd>
        </div>
      </dl>
    </article>
  );
};

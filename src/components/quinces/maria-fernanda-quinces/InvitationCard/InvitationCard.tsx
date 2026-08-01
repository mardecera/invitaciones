import { MARIA_FERNANDA_QUINCE } from "@/constants/maria-fernanda-quince.constants";

const { FECHA, LUGAR, MENSAJE } = MARIA_FERNANDA_QUINCE;

export const InvitationCard = () => {
  return (
    <article className="rounded-3xl border border-invitation-accent/30 bg-invitation-surface p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-invitation-text">
        Celebremos juntos mis quince años
      </h2>
      <p className="mt-4 text-base leading-relaxed text-invitation-muted">
        {MENSAJE}
      </p>
      <dl className="mt-6 space-y-2 text-sm text-invitation-text">
        <div>
          <dt className="font-medium">Fecha</dt>
          <dd className="capitalize">{FECHA.toLocaleDateString()}</dd>
        </div>
        <div>
          <dt className="font-medium">Lugar</dt>
          <dd>{LUGAR}</dd>
        </div>
      </dl>
    </article>
  );
};

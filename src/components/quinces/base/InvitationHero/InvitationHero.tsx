import type { InvitationHeroProps } from "./InvitationHero.types";

export const InvitationHero = ({ name }: InvitationHeroProps) => {
  return (
    <header className="rounded-3xl border border-invitation-accent/40 bg-invitation-accent/20 px-6 py-10 text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-invitation-muted">
        Mis quince años
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-wide text-invitation-text">
        {name}
      </h1>
    </header>
  );
};

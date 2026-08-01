import { MARIA_FERNANDA_QUINCE } from "@/constants/maria-fernanda-quince.constants";

const { NOMBRE } = MARIA_FERNANDA_QUINCE;

export const InvitationHero = () => {
  return (
    <header className="rounded-3xl border border-invitation-accent/40 bg-invitation-accent/20 px-6 py-10 text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-invitation-muted">
        Mis quince años
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-wide text-invitation-text">
        {NOMBRE}
      </h1>
    </header>
  );
};

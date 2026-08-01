const NotFound = () => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-invitation-bg px-6">
      <div className="max-w-md rounded-3xl border border-invitation-accent/30 bg-invitation-surface p-8 text-center shadow-sm">
        <p className="text-sm uppercase tracking-[0.35em] text-invitation-muted">
          Invitación no encontrada
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-invitation-text">
          404
        </h1>
        <p className="mt-4 text-invitation-muted">
          La invitación que buscas no está disponible.
        </p>
      </div>
    </main>
  );
};

export default NotFound;

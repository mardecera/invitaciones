type LayoutProps = {
  children: React.ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-dvh bg-invitation-bg px-0 sm:px-6">
      <div className="mx-auto flex min-h-dvh w-full max-w-125 flex-col border border-invitation-accent/25 bg-invitation-surface p-6 shadow-[0_20px_60px_-30px_oklch(0.55_0.08_350)] sm:p-10">
        {children}
      </div>
    </div>
  );
};

export default Layout;

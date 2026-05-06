export function AuthShell({ title, subtitle, children }) {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <section className="animate-card-in premium-panel relative w-full max-w-md overflow-hidden rounded-lg p-7">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-copper via-moss to-wine" />
        <div className="mb-8">
          <div className="mb-5 grid h-12 w-12 place-items-center rounded-md bg-ink text-sm font-bold text-bone shadow-lg shadow-ink/20">
            PF
          </div>
          <h1 className="text-3xl font-semibold text-ink md:text-4xl">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-ink/60">{subtitle}</p>
        </div>
        {children}
      </section>
    </main>
  );
}

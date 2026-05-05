export function AuthShell({ title, subtitle, children }) {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-stone bg-bone/80 p-6 shadow-soft backdrop-blur">
        <div className="mb-8">
          <div className="mb-5 grid h-11 w-11 place-items-center rounded-md bg-ink text-sm font-bold text-bone">PF</div>
          <h1 className="text-3xl font-semibold text-ink">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-ink/60">{subtitle}</p>
        </div>
        {children}
      </section>
    </main>
  );
}

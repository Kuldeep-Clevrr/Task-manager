export function EmptyState({ title, body }) {
  return (
    <div className="rounded-md border border-dashed border-stone bg-white/40 p-8 text-center">
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-ink/60">{body}</p>
    </div>
  );
}

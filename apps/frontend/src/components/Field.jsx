export function Field({ label, children }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      <span>{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "focus-ring min-h-10 w-full rounded-md border border-stone bg-white/70 px-3 py-2 text-sm text-ink placeholder:text-ink/40";

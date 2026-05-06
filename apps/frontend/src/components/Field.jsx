export function Field({ label, children }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      <span className="text-ink/80">{label}</span>
      {children}
    </label>
  );
}

export const inputClass = "soft-input";
export const selectClass = "soft-select";

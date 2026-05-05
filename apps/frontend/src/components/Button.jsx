export function Button({ children, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "bg-ink text-bone hover:bg-black",
    secondary: "border border-stone bg-white/50 text-ink hover:bg-white",
    danger: "bg-wine text-white hover:bg-[#642333]",
    ghost: "text-ink hover:bg-ink/5"
  };

  return (
    <button
      className={`focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

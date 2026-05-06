import { ArrowRight, ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "../components/AuthShell.jsx";
import { Button } from "../components/Button.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Member" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const roles = [
    {
      value: "Member",
      title: "Member",
      body: "Track assigned projects and move tasks through status updates.",
      icon: UserRound
    },
    {
      value: "Admin",
      title: "Admin",
      body: "Manage projects, teams, assignments, and delivery progress.",
      icon: ShieldCheck
    }
  ];

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await signup(form);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title="Create workspace access"
      subtitle="Choose the access level for this account. Admins manage projects and assignments; Members focus on assigned work."
    >
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Field label="Name">
          <input
            className={inputClass}
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </Field>
        <Field label="Email">
          <input
            className={inputClass}
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </Field>
        <Field label="Password">
          <input
            className={inputClass}
            type="password"
            minLength={6}
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
        </Field>
        <div className="grid gap-2">
          <p className="text-sm font-medium text-ink/80">Role</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {roles.map((role) => {
              const Icon = role.icon;
              const selected = form.role === role.value;

              return (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setForm({ ...form, role: role.value })}
                  className={`focus-ring lift-card rounded-md border p-4 text-left ${
                    selected ? "border-moss bg-moss text-white shadow-soft" : "border-stone/80 bg-white/65 text-ink"
                  }`}
                >
                  <span
                    className={`mb-3 grid h-9 w-9 place-items-center rounded-md ${
                      selected ? "bg-white/20 text-white" : "bg-ink text-bone"
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="block text-sm font-semibold">{role.title}</span>
                  <span className={`mt-1 block text-xs leading-5 ${selected ? "text-white/75" : "text-ink/55"}`}>
                    {role.body}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        {error ? <p className="rounded-md bg-wine/10 px-3 py-2 text-sm font-medium text-wine">{error}</p> : null}
        <Button type="submit" disabled={submitting}>
          {submitting ? "Creating account" : "Create account"}
          <ArrowRight size={17} />
        </Button>
      </form>
      <p className="mt-6 text-sm text-ink/60">
        Already have access?{" "}
        <Link className="font-semibold text-copper hover:text-ink" to="/login">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}

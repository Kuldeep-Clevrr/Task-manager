import { ArrowRight } from "lucide-react";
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
        <Field label="Role">
          <select
            className={inputClass}
            value={form.role}
            onChange={(event) => setForm({ ...form, role: event.target.value })}
            required
          >
            <option value="Member">Member</option>
            <option value="Admin">Admin</option>
          </select>
        </Field>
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

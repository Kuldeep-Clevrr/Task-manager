import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "../components/AuthShell.jsx";
import { Button } from "../components/Button.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await login(form);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to review team delivery, overdue work, and project progress.">
      <form className="grid gap-4" onSubmit={handleSubmit}>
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
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
        </Field>
        {error ? <p className="rounded-md bg-wine/10 px-3 py-2 text-sm font-medium text-wine">{error}</p> : null}
        <Button type="submit" disabled={submitting}>
          {submitting ? "Signing in" : "Sign in"}
          <ArrowRight size={17} />
        </Button>
      </form>
      <p className="mt-6 text-sm text-ink/60">
        New here?{" "}
        <Link className="font-semibold text-copper hover:text-ink" to="/signup">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}

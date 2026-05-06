import { Pencil, Plus, Trash2, UsersRound, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client.js";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { initials } from "../utils/format.js";

const blankProject = { name: "", description: "", members: [] };

export function Projects() {
  const { isAdmin } = useAuth();
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(blankProject);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    setError("");
    const [projectData, userData] = await Promise.all([
      api.projects(),
      isAdmin ? api.users() : Promise.resolve({ users: [] })
    ]);
    setProjects(projectData.projects);
    setUsers(userData.users);
  }

  useEffect(() => {
    loadData()
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [isAdmin]);

  const memberOptions = useMemo(() => users.filter((user) => user.role === "Member" || user.role === "Admin"), [users]);

  function toggleMember(id) {
    setForm((current) => ({
      ...current,
      members: current.members.includes(id)
        ? current.members.filter((memberId) => memberId !== id)
        : [...current.members, id]
    }));
  }

  function startEdit(project) {
    setEditingId(project._id);
    setForm({
      name: project.name,
      description: project.description || "",
      members: project.members?.map((member) => member._id) || []
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(blankProject);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      if (editingId) {
        await api.updateProject(editingId, form);
      } else {
        await api.createProject(form);
      }
      resetForm();
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function deleteProject(id) {
    setError("");

    try {
      await api.deleteProject(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="grid gap-8">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">Projects</p>
          <h1 className="mt-2 text-3xl font-semibold text-ink md:text-4xl">Team plans and progress</h1>
        </div>
      </section>

      {error ? <p className="rounded-md bg-wine/10 px-4 py-3 text-sm font-medium text-wine">{error}</p> : null}

      {isAdmin ? (
        <section className="premium-panel rounded-md p-5">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-ink">{editingId ? "Update project" : "Create project"}</h2>
            {editingId ? (
              <Button type="button" variant="ghost" onClick={resetForm}>
                <X size={17} />
                Cancel
              </Button>
            ) : null}
          </div>
          <form className="grid gap-4 lg:grid-cols-[1fr_1fr_auto]" onSubmit={handleSubmit}>
            <Field label="Name">
              <input
                className={inputClass}
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
              />
            </Field>
            <Field label="Description">
              <input
                className={inputClass}
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
              />
            </Field>
            <div className="flex items-end">
              <Button type="submit" disabled={submitting} className="w-full lg:w-auto">
                <Plus size={17} />
                {editingId ? "Save" : "Create"}
              </Button>
            </div>
            <div className="lg:col-span-3">
              <p className="mb-2 text-sm font-medium text-ink">Team members</p>
              <div className="flex flex-wrap gap-2">
                {memberOptions.map((user) => (
                  <button
                    key={user._id}
                    type="button"
                    onClick={() => toggleMember(user._id)}
                    className={`focus-ring rounded-md border px-3 py-2 text-sm font-medium shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                      form.members.includes(user._id)
                        ? "border-moss bg-moss text-white"
                        : "border-stone bg-bone/70 text-ink hover:bg-white"
                    }`}
                  >
                    {user.name}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </section>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-2">
        {loading ? <p className="text-sm text-ink/60">Loading projects...</p> : null}
        {!loading && !projects.length ? (
          <EmptyState title="No projects yet" body="Admins can create a project and add members to begin tracking work." />
        ) : null}
        {projects.map((project) => (
          <article key={project._id} className="lift-card rounded-md border border-stone/80 bg-white/65 p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-ink">{project.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/60">{project.description || "No description"}</p>
              </div>
              <span className="rounded-full bg-copper/15 px-3 py-1 text-sm font-semibold text-copper">
                {project.progress}% done
              </span>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-stone/60">
              <div className="h-full rounded-full bg-moss" style={{ width: `${project.progress}%` }} />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-ink/60">
              <UsersRound size={17} />
              {project.members?.slice(0, 5).map((member) => (
                <span
                  key={member._id}
                  className="grid h-8 w-8 place-items-center rounded-md bg-ink text-xs font-bold text-bone shadow-sm"
                >
                  {initials(member.name)}
                </span>
              ))}
              <span>{project.members?.length || 0} members</span>
              <span>{project.taskCount || 0} tasks</span>
            </div>
            {isAdmin ? (
              <div className="mt-5 flex gap-2 border-t border-stone/70 pt-4">
                <Button variant="secondary" onClick={() => startEdit(project)}>
                  <Pencil size={16} />
                  Edit
                </Button>
                <Button variant="danger" onClick={() => deleteProject(project._id)}>
                  <Trash2 size={16} />
                  Delete
                </Button>
              </div>
            ) : null}
          </article>
        ))}
      </section>
    </div>
  );
}

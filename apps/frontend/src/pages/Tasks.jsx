import { Check, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client.js";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { TaskCard } from "../components/TaskCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const blankTask = {
  title: "",
  description: "",
  project: "",
  assignee: "",
  status: "todo",
  priority: "medium",
  dueDate: ""
};

export function Tasks() {
  const { isAdmin } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(blankTask);
  const [filters, setFilters] = useState({ status: "", project: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    setError("");
    const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
    const [taskData, projectData, userData] = await Promise.all([
      api.tasks(params),
      api.projects(),
      isAdmin ? api.users() : Promise.resolve({ users: [] })
    ]);
    setTasks(taskData.tasks);
    setProjects(projectData.projects);
    setUsers(userData.users);
  }

  useEffect(() => {
    loadData()
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters.status, filters.project, isAdmin]);

  const selectedProject = useMemo(
    () => projects.find((project) => project._id === form.project),
    [projects, form.project]
  );

  const assigneeOptions = useMemo(() => {
    if (!selectedProject) return users;
    const memberIds = new Set(selectedProject.members?.map((member) => member._id));
    return users.filter((user) => memberIds.has(user._id));
  }, [selectedProject, users]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await api.createTask({
        ...form,
        dueDate: form.dueDate || undefined
      });
      setForm(blankTask);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function updateStatus(task, status) {
    setError("");

    try {
      await api.updateTask(task._id, { status });
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(id) {
    setError("");

    try {
      await api.deleteTask(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="grid gap-8">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">Tasks</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink md:text-4xl">Assignments and status</h1>
      </section>

      {error ? <p className="rounded-md bg-wine/10 px-4 py-3 text-sm font-medium text-wine">{error}</p> : null}

      {isAdmin ? (
        <section className="rounded-md border border-stone bg-white/60 p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-ink">Create task</h2>
          <form className="grid gap-4 lg:grid-cols-3" onSubmit={handleSubmit}>
            <Field label="Title">
              <input
                className={inputClass}
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                required
              />
            </Field>
            <Field label="Project">
              <select
                className={inputClass}
                value={form.project}
                onChange={(event) => setForm({ ...form, project: event.target.value, assignee: "" })}
                required
              >
                <option value="">Select project</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Assignee">
              <select
                className={inputClass}
                value={form.assignee}
                onChange={(event) => setForm({ ...form, assignee: event.target.value })}
                required
              >
                <option value="">Select assignee</option>
                {assigneeOptions.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Priority">
              <select
                className={inputClass}
                value={form.priority}
                onChange={(event) => setForm({ ...form, priority: event.target.value })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </Field>
            <Field label="Due date">
              <input
                className={inputClass}
                type="date"
                value={form.dueDate}
                onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
              />
            </Field>
            <div className="flex items-end">
              <Button type="submit" disabled={submitting} className="w-full">
                <Plus size={17} />
                Create
              </Button>
            </div>
            <div className="lg:col-span-3">
              <Field label="Description">
                <textarea
                  className={`${inputClass} min-h-24 resize-y`}
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                />
              </Field>
            </div>
          </form>
        </section>
      ) : null}

      <section className="flex flex-wrap gap-3 rounded-md border border-stone bg-white/50 p-3">
        <select
          className={`${inputClass} max-w-56`}
          value={filters.status}
          onChange={(event) => setFilters({ ...filters, status: event.target.value })}
        >
          <option value="">All statuses</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <select
          className={`${inputClass} max-w-64`}
          value={filters.project}
          onChange={(event) => setFilters({ ...filters, project: event.target.value })}
        >
          <option value="">All projects</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        {loading ? <p className="text-sm text-ink/60">Loading tasks...</p> : null}
        {!loading && !tasks.length ? (
          <EmptyState title="No tasks found" body="Create assignments or adjust filters to see active work." />
        ) : null}
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            actions={
              <>
                {task.status !== "done" ? (
                  <Button variant="secondary" onClick={() => updateStatus(task, "done")}>
                    <Check size={16} />
                    Done
                  </Button>
                ) : null}
                {task.status === "todo" ? (
                  <Button variant="secondary" onClick={() => updateStatus(task, "in-progress")}>
                    Start
                  </Button>
                ) : null}
                {task.status === "in-progress" ? (
                  <Button variant="secondary" onClick={() => updateStatus(task, "todo")}>
                    Move to todo
                  </Button>
                ) : null}
                {isAdmin ? (
                  <Button variant="danger" onClick={() => deleteTask(task._id)}>
                    <Trash2 size={16} />
                    Delete
                  </Button>
                ) : null}
              </>
            }
          />
        ))}
      </section>
    </div>
  );
}

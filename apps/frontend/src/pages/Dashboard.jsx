import { AlertTriangle, CheckCircle2, Clock3, FolderKanban, ListTodo, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { EmptyState } from "../components/EmptyState.jsx";
import { TaskCard } from "../components/TaskCard.jsx";

const metricIcons = {
  activeProjects: FolderKanban,
  totalTasks: ListTodo,
  inProgress: Clock3,
  done: CheckCircle2,
  overdue: AlertTriangle,
  completionRate: TrendingUp
};

export function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .dashboard()
      .then(setDashboard)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <p className="rounded-md bg-wine/10 px-4 py-3 text-sm font-medium text-wine">{error}</p>;
  }

  if (!dashboard) {
    return <div className="text-sm text-ink/60">Loading dashboard...</div>;
  }

  const metrics = [
    ["activeProjects", "Active projects", dashboard.metrics.activeProjects],
    ["totalTasks", "Total tasks", dashboard.metrics.totalTasks],
    ["inProgress", "In progress", dashboard.metrics.inProgress],
    ["done", "Completed", dashboard.metrics.done],
    ["overdue", "Overdue", dashboard.metrics.overdue],
    ["completionRate", "Completion", `${dashboard.metrics.completionRate}%`]
  ];

  return (
    <div className="grid gap-8">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">Overview</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink md:text-4xl">Delivery control room</h1>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map(([key, label, value]) => {
          const Icon = metricIcons[key];
          return (
            <div key={key} className="lift-card rounded-md border border-stone/80 bg-white/65 p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-ink/60">{label}</p>
                <span className="grid h-9 w-9 place-items-center rounded-md bg-ink text-bone shadow-md shadow-ink/15">
                  <Icon size={18} />
                </span>
              </div>
              <p className="mt-5 text-3xl font-semibold text-ink">{value}</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div>
          <h2 className="mb-3 text-lg font-semibold text-ink">Upcoming work</h2>
          <div className="grid gap-3">
            {dashboard.upcomingTasks.length ? (
              dashboard.upcomingTasks.map((task) => <TaskCard key={task._id} task={task} />)
            ) : (
              <EmptyState title="No upcoming tasks" body="Create tasks with due dates to see the next delivery priorities." />
            )}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold text-ink">Overdue</h2>
          <div className="grid gap-3">
            {dashboard.overdueTasks.length ? (
              dashboard.overdueTasks.map((task) => <TaskCard key={task._id} task={task} />)
            ) : (
              <EmptyState title="Nothing overdue" body="Good shape. Work that slips past due dates will appear here." />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

import { Calendar, UserRound } from "lucide-react";
import { formatDate, isOverdue } from "../utils/format.js";
import { PriorityBadge, StatusBadge } from "./StatusBadge.jsx";

export function TaskCard({ task, actions }) {
  return (
    <article className="lift-card rounded-md border border-stone/80 bg-white/65 p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-ink">{task.title}</h3>
          <p className="mt-1 text-sm text-ink/55">{task.project?.name || "No project"}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
        </div>
      </div>
      {task.description ? <p className="mt-3 text-sm leading-6 text-ink/65">{task.description}</p> : null}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink/60">
        <span className={`inline-flex items-center gap-1.5 ${isOverdue(task) ? "font-semibold text-wine" : ""}`}>
          <Calendar size={16} />
          {formatDate(task.dueDate)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <UserRound size={16} />
          {task.assignee?.name || "Unassigned"}
        </span>
      </div>
      {actions ? <div className="mt-4 flex flex-wrap gap-2 border-t border-stone/70 pt-4">{actions}</div> : null}
    </article>
  );
}

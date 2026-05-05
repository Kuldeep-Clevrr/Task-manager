import { statusLabel } from "../utils/format.js";

const statusStyles = {
  todo: "bg-stone/60 text-ink",
  "in-progress": "bg-copper/15 text-copper",
  done: "bg-moss/15 text-moss"
};

const priorityStyles = {
  low: "bg-stone/60 text-ink/70",
  medium: "bg-copper/15 text-copper",
  high: "bg-wine/15 text-wine"
};

export function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}>
      {statusLabel(status)}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${priorityStyles[priority]}`}>
      {priority}
    </span>
  );
}

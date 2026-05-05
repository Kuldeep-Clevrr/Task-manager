export function formatDate(date) {
  if (!date) return "No due date";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
}

export function isOverdue(task) {
  return task.dueDate && task.status !== "done" && new Date(task.dueDate) < new Date();
}

export function statusLabel(status) {
  return {
    todo: "To do",
    "in-progress": "In progress",
    done: "Done"
  }[status];
}

export function initials(name = "") {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

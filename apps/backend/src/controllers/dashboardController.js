import { Project } from "../models/Project.js";
import { Task } from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function taskScope(user) {
  if (user.role === "Admin") return {};
  return { assignee: user._id };
}

function projectScope(user) {
  if (user.role === "Admin") return {};
  return { members: user._id };
}

export const getDashboard = asyncHandler(async (req, res) => {
  const now = new Date();
  const scope = taskScope(req.user);

  const [totalTasks, todo, inProgress, done, overdue, activeProjects, upcomingTasks, overdueTasks] =
    await Promise.all([
      Task.countDocuments(scope),
      Task.countDocuments({ ...scope, status: "todo" }),
      Task.countDocuments({ ...scope, status: "in-progress" }),
      Task.countDocuments({ ...scope, status: "done" }),
      Task.countDocuments({ ...scope, status: { $ne: "done" }, dueDate: { $lt: now } }),
      Project.countDocuments(projectScope(req.user)),
      Task.find({ ...scope, status: { $ne: "done" }, dueDate: { $gte: now } })
        .populate("project", "name")
        .populate("assignee", "name email")
        .sort({ dueDate: 1 })
        .limit(5),
      Task.find({ ...scope, status: { $ne: "done" }, dueDate: { $lt: now } })
        .populate("project", "name")
        .populate("assignee", "name email")
        .sort({ dueDate: 1 })
        .limit(5)
    ]);

  res.json({
    metrics: {
      totalTasks,
      todo,
      inProgress,
      done,
      overdue,
      activeProjects,
      completionRate: totalTasks ? Math.round((done / totalTasks) * 100) : 0
    },
    upcomingTasks,
    overdueTasks
  });
});

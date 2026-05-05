import mongoose from "mongoose";
import { Project } from "../models/Project.js";
import { Task } from "../models/Task.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const taskPopulate = [
  { path: "project", select: "name members owner" },
  { path: "assignee", select: "name email role" },
  { path: "createdBy", select: "name email role" }
];

function taskVisibility(user) {
  if (user.role === "Admin") return {};
  return { assignee: user._id };
}

async function assertProjectMember(projectId, userId) {
  const project = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  const memberIds = project.members.map((member) => member.toString());
  const isMember = memberIds.includes(userId.toString()) || project.owner.toString() === userId.toString();

  if (!isMember) {
    throw new ApiError(422, "Assignee must be a member of the selected project");
  }

  return project;
}

export const listTasks = asyncHandler(async (req, res) => {
  const query = { ...taskVisibility(req.user) };

  if (req.query.project) query.project = req.query.project;
  if (req.query.status) query.status = req.query.status;

  const tasks = await Task.find(query).populate(taskPopulate).sort({ dueDate: 1, createdAt: -1 });
  res.json({ tasks });
});

export const createTask = asyncHandler(async (req, res) => {
  await assertProjectMember(req.body.project, req.body.assignee);

  const task = await Task.create({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status,
    priority: req.body.priority,
    dueDate: req.body.dueDate,
    project: req.body.project,
    assignee: req.body.assignee,
    createdBy: req.user._id
  });

  await task.populate(taskPopulate);
  res.status(201).json({ task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  if (req.user.role !== "Admin" && task.assignee.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You can only update tasks assigned to you");
  }

  if (req.user.role === "Member") {
    if (!req.body.status) {
      throw new ApiError(422, "Status is required");
    }

    task.status = req.body.status;
  } else {
    if (req.body.project !== undefined || req.body.assignee !== undefined) {
      await assertProjectMember(req.body.project || task.project, req.body.assignee || task.assignee);
    }

    ["title", "description", "status", "priority", "dueDate", "project", "assignee"].forEach((field) => {
      if (req.body[field] !== undefined) task[field] = req.body[field];
    });
  }

  await task.save();
  await task.populate(taskPopulate);

  res.json({ task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const taskId = new mongoose.Types.ObjectId(req.params.id);
  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  await task.deleteOne();
  res.status(204).send();
});

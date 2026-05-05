import mongoose from "mongoose";
import { Project } from "../models/Project.js";
import { Task } from "../models/Task.js";
import { User } from "../models/User.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const projectPopulate = [
  { path: "owner", select: "name email role" },
  { path: "members", select: "name email role" }
];

function uniqueIds(ids) {
  return [...new Set(ids.filter(Boolean).map((id) => id.toString()))];
}

async function normalizeMembers(memberIds, ownerId) {
  const ids = uniqueIds([ownerId, ...(memberIds || [])]);
  const count = await User.countDocuments({ _id: { $in: ids } });

  if (count !== ids.length) {
    throw new ApiError(422, "One or more selected team members do not exist");
  }

  return ids;
}

function visibleProjectQuery(user) {
  if (user.role === "Admin") return {};

  return {
    $or: [{ owner: user._id }, { members: user._id }]
  };
}

export const listProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find(visibleProjectQuery(req.user))
    .populate(projectPopulate)
    .sort({ updatedAt: -1 });

  const projectIds = projects.map((project) => project._id);
  const taskStats = await Task.aggregate([
    { $match: { project: { $in: projectIds } } },
    {
      $group: {
        _id: "$project",
        total: { $sum: 1 },
        done: { $sum: { $cond: [{ $eq: ["$status", "done"] }, 1, 0] } }
      }
    }
  ]);

  const statsByProject = new Map(taskStats.map((stat) => [stat._id.toString(), stat]));
  const projectsWithProgress = projects.map((project) => {
    const stats = statsByProject.get(project._id.toString()) || { total: 0, done: 0 };

    return {
      ...project.toObject(),
      progress: stats.total ? Math.round((stats.done / stats.total) * 100) : 0,
      taskCount: stats.total
    };
  });

  res.json({ projects: projectsWithProgress });
});

export const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.id,
    ...visibleProjectQuery(req.user)
  }).populate(projectPopulate);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  res.json({ project });
});

export const createProject = asyncHandler(async (req, res) => {
  const members = await normalizeMembers(req.body.members, req.user._id);
  const project = await Project.create({
    name: req.body.name,
    description: req.body.description,
    owner: req.user._id,
    members
  });

  await project.populate(projectPopulate);
  res.status(201).json({ project });
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  if (req.body.name !== undefined) project.name = req.body.name;
  if (req.body.description !== undefined) project.description = req.body.description;
  if (req.body.members !== undefined) {
    project.members = await normalizeMembers(req.body.members, project.owner);
  }

  await project.save();
  await project.populate(projectPopulate);

  res.json({ project });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const projectId = new mongoose.Types.ObjectId(req.params.id);
  const project = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  await Task.deleteMany({ project: projectId });
  await project.deleteOne();

  res.status(204).send();
});

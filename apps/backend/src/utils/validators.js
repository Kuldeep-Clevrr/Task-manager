import { body, param, query } from "express-validator";
import mongoose from "mongoose";

export const isObjectId = (value) => mongoose.Types.ObjectId.isValid(value);

export const objectIdParam = (name = "id") => [
  param(name).custom(isObjectId).withMessage(`Invalid ${name}`)
];

export const signupRules = [
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Name must be 2-80 characters"),
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("role").isIn(["Admin", "Member"]).withMessage("Role must be Admin or Member")
];

export const loginRules = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required")
];

export const projectRules = [
  body("name").trim().isLength({ min: 2, max: 120 }).withMessage("Project name must be 2-120 characters"),
  body("description")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 800 })
    .withMessage("Project description cannot exceed 800 characters"),
  body("members").optional().isArray().withMessage("Members must be an array"),
  body("members.*").optional().custom(isObjectId).withMessage("Invalid member id")
];

export const projectUpdateRules = [
  body("name").optional().trim().isLength({ min: 2, max: 120 }).withMessage("Project name must be 2-120 characters"),
  body("description")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 800 })
    .withMessage("Project description cannot exceed 800 characters"),
  body("members").optional().isArray().withMessage("Members must be an array"),
  body("members.*").optional().custom(isObjectId).withMessage("Invalid member id")
];

export const taskRules = [
  body("title").trim().isLength({ min: 2, max: 160 }).withMessage("Task title must be 2-160 characters"),
  body("description")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Task description cannot exceed 1000 characters"),
  body("status").optional().isIn(["todo", "in-progress", "done"]).withMessage("Invalid status"),
  body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
  body("dueDate").optional({ values: "falsy" }).isISO8601().toDate().withMessage("Due date must be valid"),
  body("project").custom(isObjectId).withMessage("Valid project is required"),
  body("assignee").custom(isObjectId).withMessage("Valid assignee is required")
];

export const taskUpdateRules = [
  body("title").optional().trim().isLength({ min: 2, max: 160 }).withMessage("Task title must be 2-160 characters"),
  body("description")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Task description cannot exceed 1000 characters"),
  body("status").optional().isIn(["todo", "in-progress", "done"]).withMessage("Invalid status"),
  body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
  body("dueDate").optional({ values: "falsy" }).isISO8601().toDate().withMessage("Due date must be valid"),
  body("project").optional().custom(isObjectId).withMessage("Invalid project"),
  body("assignee").optional().custom(isObjectId).withMessage("Invalid assignee")
];

export const taskQueryRules = [
  query("project").optional().custom(isObjectId).withMessage("Invalid project filter"),
  query("status").optional().isIn(["todo", "in-progress", "done"]).withMessage("Invalid status filter")
];

export const roleRules = [body("role").isIn(["Admin", "Member"]).withMessage("Role must be Admin or Member")];

import { Router } from "express";
import {
  createTask,
  deleteTask,
  listTasks,
  updateTask
} from "../controllers/taskController.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validateRequest } from "../middleware/errorHandler.js";
import { objectIdParam, taskQueryRules, taskRules, taskUpdateRules } from "../utils/validators.js";

const router = Router();

router.use(authenticate);
router.get("/", taskQueryRules, validateRequest, listTasks);
router.post("/", authorize("Admin"), taskRules, validateRequest, createTask);
router.patch("/:id", objectIdParam(), taskUpdateRules, validateRequest, updateTask);
router.delete("/:id", authorize("Admin"), objectIdParam(), validateRequest, deleteTask);

export default router;

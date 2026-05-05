import { Router } from "express";
import {
  createProject,
  deleteProject,
  getProject,
  listProjects,
  updateProject
} from "../controllers/projectController.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validateRequest } from "../middleware/errorHandler.js";
import { objectIdParam, projectRules, projectUpdateRules } from "../utils/validators.js";

const router = Router();

router.use(authenticate);
router.get("/", listProjects);
router.get("/:id", objectIdParam(), validateRequest, getProject);
router.post("/", authorize("Admin"), projectRules, validateRequest, createProject);
router.patch("/:id", authorize("Admin"), objectIdParam(), projectUpdateRules, validateRequest, updateProject);
router.delete("/:id", authorize("Admin"), objectIdParam(), validateRequest, deleteProject);

export default router;

import { Router } from "express";
import { listUsers, updateUserRole } from "../controllers/userController.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validateRequest } from "../middleware/errorHandler.js";
import { objectIdParam, roleRules } from "../utils/validators.js";

const router = Router();

router.use(authenticate);
router.get("/", authorize("Admin"), listUsers);
router.patch("/:id/role", authorize("Admin"), objectIdParam(), roleRules, validateRequest, updateUserRole);

export default router;

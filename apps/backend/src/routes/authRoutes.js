import { Router } from "express";
import { login, me, signup } from "../controllers/authController.js";
import { authenticate } from "../middleware/auth.js";
import { validateRequest } from "../middleware/errorHandler.js";
import { loginRules, signupRules } from "../utils/validators.js";

const router = Router();

router.post("/signup", signupRules, validateRequest, signup);
router.post("/login", loginRules, validateRequest, login);
router.get("/me", authenticate, me);

export default router;

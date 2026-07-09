import { Router } from "express";
import { register, login, logout, getMe } from "../controllers/authController.js";
import { registerValidator, loginValidator } from "../validators/authValidator.js";
import validate from "../middleware/validate.js";
import { protect } from "../middleware/auth.js";
import { authLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/register", authLimiter, registerValidator, validate, register);
router.post("/login", authLimiter, loginValidator, validate, login);
router.post("/logout", logout);
router.get("/me", protect, getMe);

export default router;

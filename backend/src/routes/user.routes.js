import express from "express";
import { getProfile, updateProfile, getUserById } from "../controllers/user.controller.js";
import { authMiddleware, requireAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.get("/:id", authMiddleware, requireAdmin, getUserById);

export default router;

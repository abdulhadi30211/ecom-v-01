import express from "express";
import {
  checkout,
  listOrders,
  getOrder,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import { authMiddleware, requireAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/checkout", authMiddleware, checkout);
router.get("/", authMiddleware, listOrders);
router.get("/:id", authMiddleware, getOrder);
router.put("/:id/status", authMiddleware, requireAdmin, updateOrderStatus);

export default router;

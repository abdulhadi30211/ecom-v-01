import express from "express";
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";
import { authMiddleware, requireSellerOrAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", listProducts);
router.get("/:id", getProduct);
router.post("/", authMiddleware, requireSellerOrAdmin, createProduct);
router.put("/:id", authMiddleware, requireSellerOrAdmin, updateProduct);
router.delete("/:id", authMiddleware, requireSellerOrAdmin, deleteProduct);

export default router;

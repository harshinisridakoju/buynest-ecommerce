import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Place an order from the current cart
router.post("/", protect, createOrder);

// Get the logged-in user's order history
// NOTE: this must come before "/:id" so "myorders" isn't treated as an ID
router.get("/myorders", protect, getMyOrders);

// Get a single order (owner or admin — enforced in the controller)
router.get("/:id", protect, getOrderById);

// Update an order's status (admin only)
router.put("/:id/status", protect, admin, updateOrderStatus);

export default router;

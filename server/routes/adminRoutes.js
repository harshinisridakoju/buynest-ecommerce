import express from "express";
import {
  getStats,
  getAllOrders,
  getAllUsers,
} from "../controllers/adminController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// All admin routes require a logged-in admin user
router.get("/stats", protect, admin, getStats);
router.get("/orders", protect, admin, getAllOrders);
router.get("/users", protect, admin, getAllUsers);

export default router;

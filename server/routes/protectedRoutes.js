import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Any logged-in user can access this
router.get("/dashboard", protect, (req, res) => {
  res.status(200).json({
    message: `Welcome ${req.user.name}, this is a protected route.`,
    user: req.user,
  });
});

// Only admins can access this
router.get("/admin-only", protect, admin, (req, res) => {
  res.status(200).json({
    message: `Welcome admin ${req.user.name}, this is an admin-only route.`,
  });
});

export default router;

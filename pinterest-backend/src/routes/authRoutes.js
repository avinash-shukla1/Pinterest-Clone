import express from "express";
import { registerUser, requestOtp, verifyOtp, getUserProfile } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", requestOtp);
router.post("/verify-otp", verifyOtp);

// Protected route example
router.get("/profile", protect, getUserProfile);

export default router;

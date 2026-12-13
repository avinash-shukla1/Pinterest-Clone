import express from "express";
import {
  createPin,
  getPins,
  getUserPins,
} from "../controllers/pinController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// GET /api/pins
// POST /api/pins
router.route("/").get(getPins).post(protect, upload.single("image"), createPin);

// GET /api/pins/user/:id
router.get("/user/:id", getUserPins);

export default router;

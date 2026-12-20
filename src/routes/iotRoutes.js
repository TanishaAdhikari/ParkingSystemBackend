
import express from "express";
import { sensorUpdate } from "../controllers/iotController.js";
import iotAuth from "../middleware/iotAuthMiddleware.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Actual ESP32 device
router.post("/sensor-update", iotAuth, sensorUpdate);

// Website simulation for logged-in users
router.post("/simulate-update", protect, sensorUpdate);

export default router;

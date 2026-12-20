import express from "express";
import { getAllSlots, getCurrentParking, getParkingHistory } from "../controllers/parkingController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/slots", getAllSlots);
router.get("/current",protect,getCurrentParking)
router.get("/history",protect,getParkingHistory)
export default router;
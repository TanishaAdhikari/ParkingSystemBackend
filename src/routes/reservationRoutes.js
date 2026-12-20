import express from "express";
import {
    reserveSlot,
    cancelReservation
} from "../controllers/reservationController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/reserve", protect, reserveSlot);
router.delete("/cancel/:reservationId", protect, cancelReservation);

export default router;
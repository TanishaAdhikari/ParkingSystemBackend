import express from "express";

import {
    getAllUsers,
    getDashboard,
    getUserById, 
    getAllParkingHistory
} from "../controllers/adminController.js";



import protect from "../middleware/authMiddleware.js";
import isAdmin from "../middleware/adminMiddleware.js";

const router = express.Router();

// All routes below require admin authentication
router.use(protect, isAdmin);

router.get("/dashboard", getDashboard);
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.get("/history", getAllParkingHistory);

export default router;
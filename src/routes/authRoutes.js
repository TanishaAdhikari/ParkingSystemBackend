import express from "express";

import {register,login} from "../controllers/authController.js";
import upload from "../middleware/uploadMiddleware.js";
import { getProfile } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";
const router=express.Router();

router.post(
"/register",
upload.single("licensePhoto"),
register
);
router.post("/login",login);
router.get("/profile", protect, getProfile);
export default router;

/* yesma ma postman ma run garera userCreate garne 
through registration */
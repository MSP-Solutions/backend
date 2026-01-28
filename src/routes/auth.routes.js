import express from "express";
import { loginUser, updatePassword } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login/", loginUser);
router.post("/update-password/", protect, updatePassword);

export default router;

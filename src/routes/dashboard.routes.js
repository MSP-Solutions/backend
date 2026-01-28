// routes/dashboard.routes.js
import express from "express";
import { getDashboardData } from "../services/dashboard.service.js";

const router = express.Router();

// GET Dashboard data
router.get("/admin/dashboard", async (req, res, next) => {
  try {
    const data = await getDashboardData();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;

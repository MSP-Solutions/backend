import express from "express";
import {
  createSubAdmin,
  getAllSubAdmins,
  deleteSubAdmin,
  resetSubAdminPassword
} from "../controllers/admin.controller.js";

const router = express.Router();

router.post("/subadmin", createSubAdmin);
router.get("/subadmin", getAllSubAdmins);
router.delete("/subadmin/:id", deleteSubAdmin);
router.post("/subadmin/:id/reset-password", resetSubAdminPassword);

export default router;

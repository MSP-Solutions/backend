import express from "express";
import multer from "multer";
import { protect, authorizeAdmin } from "../middlewares/auth.middleware.js";
import {
  addAboutUs,
  getAllAboutUs,
  editAboutUs,
  deleteAboutUs,
} from "../services/aboutUs.service.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// ===================
// Admin routes → Protected
// ===================

// Add About Us
router.post(
  "/admin/about-us",
  protect,
  authorizeAdmin,
  upload.single("image"),
  async (req, res, next) => {
    try {
      const { title, description } = req.body;
      const aboutUs = await addAboutUs(title, description, req.file);

      res.json({
        message: "About Us entry created successfully",
        id: aboutUs.id,
      });
    } catch (err) {
      next(err);
    }
  }
);

// Edit About Us
router.post(
  "/admin/about-us/:id",
  protect,
  authorizeAdmin,
  upload.single("image"),
  async (req, res, next) => {
    try {
      const { title, description } = req.body;
      const updated = await editAboutUs(
        req.params.id,
        title,
        description,
        req.file
      );

      res.json({
        message: "About Us entry updated successfully",
        aboutUs: updated,
      });
    } catch (err) {
      next(err);
    }
  }
);

// Delete About Us
router.delete(
  "/admin/about-us/:id",
  protect,
  authorizeAdmin,
  async (req, res, next) => {
    try {
      await deleteAboutUs(req.params.id);
      res.json({ message: "About Us entry deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
);

// ===================
// Public route
// ===================
router.get("/about-us", async (req, res, next) => {
  try {
    const data = await getAllAboutUs();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;

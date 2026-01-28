import express from "express";
import multer from "multer";
import Notice from "../models/notice.js";
import { protect, authorizeAdmin } from "../middlewares/auth.middleware.js";
import {
  uploadFile,
  deleteFile,
  extractPublicIdFromUrl,
} from "../helpers/upload.js";
import fs from "fs";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// =======================
// Public Routes
// =======================
router.get("/notice", async (req, res, next) => {
  try {
    const notices = await Notice.findAll({ order: [["createdAt", "DESC"]] });
    res.json(notices);
  } catch (err) {
    next(err);
  }
});

// =======================
// Admin Routes → Protected
// =======================

// Add Notice
router.post(
  "/admin/notice",
  protect,
  authorizeAdmin,
  upload.single("image"),
  async (req, res, next) => {
    try {
      if (!req.file)
        return res.status(400).json({ message: "Image is required" });

      const imageUrl = await uploadFile(req.file.path, "notice");
      fs.unlinkSync(req.file.path);

      const notice = await Notice.create({ image: imageUrl });
      res.json({ message: "Notice added", id: notice.id });
    } catch (err) {
      next(err);
    }
  }
);

// Update Notice
router.post(
  "/admin/notice/:id",
  protect,
  authorizeAdmin,
  upload.single("image"),
  async (req, res, next) => {
    try {
      const notice = await Notice.findByPk(req.params.id);
      if (!notice) return res.status(404).json({ message: "Notice not found" });

      // Delete old image
      if (notice.image) {
        const publicId = extractPublicIdFromUrl(notice.image, "notice");
        await deleteFile(publicId);
      }

      // Upload new image
      const imageUrl = await uploadFile(req.file.path, "notice");
      fs.unlinkSync(req.file.path);

      notice.image = imageUrl;
      await notice.save();

      res.json({ message: "Notice updated", notice });
    } catch (err) {
      next(err);
    }
  }
);

// Delete Notice
router.delete(
  "/admin/notice/:id",
  protect,
  authorizeAdmin,
  async (req, res, next) => {
    try {
      const notice = await Notice.findByPk(req.params.id);
      if (!notice) return res.status(404).json({ message: "Notice not found" });

      if (notice.image) {
        const publicId = extractPublicIdFromUrl(notice.image, "notice");
        await deleteFile(publicId);
      }

      await notice.destroy();
      res.json({ message: "Notice deleted" });
    } catch (err) {
      next(err);
    }
  }
);

export default router;

import express from "express";
import multer from "multer";
import {
  addAlumni,
  getAlumni,
  getAlumniById,
  updateAlumni,
  deleteAlumni,
} from "../services/alumni.service.js";
import { protect, authorizeAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// =======================
// ADMIN ROUTES → Protected
// =======================

// ADD Alumni
router.post(
  "/admin/alumni",
  protect,
  authorizeAdmin,
  upload.single("image"),
  async (req, res, next) => {
    try {
      const { name, batch, workingAs } = req.body;
      const alumni = await addAlumni(name, batch, workingAs, req.file);
      res.json({
        message: "Alumni added successfully",
        id: alumni.id,
      });
    } catch (err) {
      next(err);
    }
  }
);

// UPDATE Alumni
router.post(
  "/admin/alumni/:id",
  protect,
  authorizeAdmin,
  upload.single("image"),
  async (req, res, next) => {
    try {
      const { name, batch, workingAs } = req.body;
      const alumni = await updateAlumni(
        req.params.id,
        name,
        batch,
        workingAs,
        req.file
      );
      res.json({ message: "Alumni updated successfully", alumni });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE Alumni
router.delete(
  "/admin/alumni/:id",
  protect,
  authorizeAdmin,
  async (req, res, next) => {
    try {
      await deleteAlumni(req.params.id);
      res.json({ message: "Alumni deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
);

// =======================
// PUBLIC ROUTES
// =======================

// GET Alumni with Pagination + Filters
router.get("/alumni", async (req, res, next) => {
  try {
    const { page = 0, size = 10, name, batch, workingAs } = req.query;
    const result = await getAlumni(
      Number(page),
      Number(size),
      name,
      batch,
      workingAs
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// GET Alumni by ID
router.get("/alumni/:id", async (req, res, next) => {
  try {
    const alumni = await getAlumniById(req.params.id);
    res.json(alumni);
  } catch (err) {
    next(err);
  }
});

export default router;

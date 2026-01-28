import express from "express";
import multer from "multer";
import { protect, authorizeAdmin } from "../middlewares/auth.middleware.js";
import {
  addEventProject,
  getAllEvents,
  getEventById,
  updateEventProject,
  deleteEventProject,
} from "../services/eventProject.service.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// =======================
// Public Routes
// =======================
router.get("/events", async (req, res, next) => {
  try {
    const { page = 0, size = 10, title } = req.query;
    const result = await getAllEvents(Number(page), Number(size), title);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get("/events/:id", async (req, res, next) => {
  try {
    const event = await getEventById(req.params.id);
    res.json(event);
  } catch (err) {
    next(err);
  }
});

// =======================
// Admin Routes → Protected
// =======================
router.post(
  "/admin/events",
  protect,
  authorizeAdmin,
  upload.array("files"),
  async (req, res, next) => {
    try {
      const { title, description, projectDate, address } = req.body;
      const event = await addEventProject(
        title,
        description,
        projectDate,
        address,
        req.files
      );
      res.json({ message: "Event/Project added", id: event.id });
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  "/admin/events/:id",
  protect,
  authorizeAdmin,
  upload.array("files"),
  async (req, res, next) => {
    try {
      const { title, description, projectDate, address } = req.body;
      await updateEventProject(
        req.params.id,
        title,
        description,
        projectDate,
        address,
        req.files
      );
      res.json({ message: "Event/Project updated" });
    } catch (err) {
      next(err);
    }
  }
);

router.delete(
  "/admin/events/:id",
  protect,
  authorizeAdmin,
  async (req, res, next) => {
    try {
      await deleteEventProject(req.params.id);
      res.json({ message: "Event/Project deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
);

export default router;

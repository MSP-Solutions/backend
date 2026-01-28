import express from "express";
import multer from "multer";
import { protect, authorizeAdmin } from "../middlewares/auth.middleware.js";
import {
  addBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../services/blog.service.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// =======================
// ADMIN ROUTES → Protected
// =======================

router.post("/admin/blog", protect, authorizeAdmin, upload.single("image"), async (req, res, next) => {
  try {
    const { title, publishDate, description, author } = req.body;
    const blog = await addBlog(title, publishDate, description, author, req.file);
    res.json({ message: "Blog added successfully", id: blog.id });
  } catch (err) {
    next(err);
  }
});

router.post("/admin/blog/:id", protect, authorizeAdmin, upload.single("image"), async (req, res, next) => {
  try {
    const { title, publishDate, description, author } = req.body;
    const updated = await updateBlog(req.params.id, title, publishDate, description, author, req.file);
    res.json({ message: "Blog updated successfully", blog: updated });
  } catch (err) {
    next(err);
  }
});

router.delete("/admin/blog/:id", protect, authorizeAdmin, async (req, res, next) => {
  try {
    await deleteBlog(req.params.id);
    res.json({ message: "Blog deleted successfully" });
  } catch (err) {
    next(err);
  }
});

// =======================
// PUBLIC ROUTES
// =======================

router.get("/blog", async (req, res, next) => {
  try {
    const { page = 0, size = 10, keyword } = req.query;
    const result = await getBlogs(Number(page), Number(size), keyword);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get("/blog/:id", async (req, res, next) => {
  try {
    const blog = await getBlogById(req.params.id);
    res.json(blog);
  } catch (err) {
    next(err);
  }
});

export default router;

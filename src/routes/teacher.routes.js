import express from "express";
import multer from "multer";
import {
  addTeacher,
  getTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
} from "../services/teacher.service.js";
import { protect, authorizeAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// =======================
// ADMIN ROUTES → Protected
// =======================
router.post("/admin/teacher", protect, authorizeAdmin, upload.single("image"), async (req, res, next) => {
  try {
    const { name, subject, teacher_role, teachingClasses } = req.body;
    const teacher = await addTeacher(name, subject, teacher_role, teachingClasses, req.file);
    res.json({ message: "Teacher added successfully", id: teacher.id });
  } catch (err) {
    next(err);
  }
});

router.post("/admin/teacher/:id", protect, authorizeAdmin, upload.single("image"), async (req, res, next) => {
  try {
    const { name, subject, teacher_role, teachingClasses } = req.body;
    const teacher = await updateTeacher(req.params.id, name, subject, teacher_role, teachingClasses, req.file);
    res.json({ message: "Teacher updated successfully", teacher });
  } catch (err) {
    next(err);
  }
});

router.delete("/admin/teacher/:id", protect, authorizeAdmin, async (req, res, next) => {
  try {
    await deleteTeacher(req.params.id);
    res.json({ message: "Teacher deleted successfully" });
  } catch (err) {
    next(err);
  }
});

// =======================
// PUBLIC ROUTES
// =======================
router.get("/teacher", async (req, res, next) => {
  try {
    const { page = 0, size = 10, name } = req.query;
    const teachers = await getTeachers(Number(page), Number(size), name);
    res.json(teachers);
  } catch (err) {
    next(err);
  }
});

router.get("/teacher/:id", async (req, res, next) => {
  try {
    const teacher = await getTeacherById(req.params.id);
    res.json(teacher);
  } catch (err) {
    next(err);
  }
});

export default router;

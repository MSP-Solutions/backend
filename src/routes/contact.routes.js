import express from "express";
import { protect, authorizeAdmin } from "../middlewares/auth.middleware.js";
import {
  addContact,
  getAllContacts,
  getContactById,
  updateContact,
  deleteContact,
} from "../services/contact.service.js";

const router = express.Router();

// =======================
// Public Routes
// =======================
router.get("/contact", async (req, res, next) => {
  try {
    const contacts = await getAllContacts();
    res.json(contacts);
  } catch (err) {
    next(err);
  }
});

router.get("/contact/:id", async (req, res, next) => {
  try {
    const contact = await getContactById(req.params.id);
    res.json(contact);
  } catch (err) {
    next(err);
  }
});

// =======================
// Admin Routes → Protected
// =======================
router.post("/admin/contact", protect, authorizeAdmin, async (req, res, next) => {
  try {
    const contact = await addContact(req.body);
    res.json({ message: "Contact added successfully", id: contact.id });
  } catch (err) {
    next(err);
  }
});

router.post("/admin/contact/:id", protect, authorizeAdmin, async (req, res, next) => {
  try {
    const contact = await updateContact(req.params.id, req.body);
    res.json({ message: "Contact updated successfully", id: contact.id });
  } catch (err) {
    next(err);
  }
});

router.delete("/admin/contact/:id", protect, authorizeAdmin, async (req, res, next) => {
  try {
    await deleteContact(req.params.id);
    res.json({ message: "Contact deleted successfully" });
  } catch (err) {
    next(err);
  }
});

export default router;

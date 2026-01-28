// // routes/admin.routes.js
// import express from "express";
// import multer from "multer";
// import {
//   getAdminProfile,
//   updateAdminProfile,
// } from "../services/admin.service.js";
// import { protect } from "../middlewares/auth.middleware.js";

// const router = express.Router();
// const upload = multer({ dest: "uploads/" });

// // GET profile (for logged-in admin)
// router.get("/admin/profile", protect, async (req, res, next) => {
//   try {
//     const admin = await getAdminProfile(req.admin.id); // assuming protect adds req.admin
//     res.json(admin);
//   } catch (err) {
//     next(err);
//   }
// });

// // UPDATE profile
// router.post(
//   "/admin/profile",
//   protect,
//   upload.single("profileImage"),
//   async (req, res, next) => {
//     try {
//       const updatedAdmin = await updateAdminProfile(
//         req.admin.id,
//         req.body,
//         req.file,
//       );
//       res.json({
//         message: "Profile updated successfully",
//         admin: updatedAdmin,
//       });
//     } catch (err) {
//       next(err);
//     }
//   },
// );

// export default router;
